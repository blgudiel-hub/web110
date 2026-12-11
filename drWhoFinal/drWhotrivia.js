//Brian Gudiel 12/9/26
"use strict"

// used to connect to html attributes
const questionNum = document.querySelector("#questionNum");
const scoreNum = document.querySelector("#score");
const question = document.querySelector("#question");
const buttons = document.querySelector("#buttons");
const results = document.querySelector("#results");
const instructions = document.querySelector("#instructions");

let score = 0;
let percentage = 0;
let questionNumber = 0;
let answered = false;
let performance;

// stores trivia questions and answers
const drTrivia = [
    { question: "When the Doctor first meets little Amelia outside after he crashes the TARDIS, what food does he ask her for?",
        answers: ["Fish fingers", "An apple", "Toast", "Yogurt"], correct: 1},

    { question: "How many episodes of 'Classic Who' aired prior to the movie with Paul McGann?",
        answers: ["694", "1259", "347", "569"], correct: 0},

    { question: "Professors Yana and Thascalos were aliases used by which villain?",
        answers: ["Daleks", "The Silence", "The Master", "The Great Intelligence"], correct: 2},
        
    { question: "Which volcano does the Doctor and his companion watch explode in season 4?",
        answers: ["Krakatoa", "Mount St. Helens", "Eyjafjallajokull", "Mount Vesuvius"], correct: 3},

    { question: "What enemy do the Doctor and Rose face in the episode 'Rose'?",
        answers: ["Cybermen", "Autons", "Slitheen", "Gelf"], correct: 1}
]

//containes message and color if question was right or wrong
const feedbackMess = {
    correct: {
        bg: "#90EE90",
        message: "That is correct. Please press Enter."
    },
    incorrect: {
        bg: "#FF9999",
        message: "That is incorrect. Please press Enter."
    }
};

//this is used to display question and anwsers
function quiz() {
    
    //gets data from drTrivia
    const currentQuestion = drTrivia[questionNumber];
    questionNum.textContent = "question" + (questionNumber + 1)
    //will diplay question content
    question.textContent = currentQuestion.question;
    //this will extract the answers from drTrivia
    document.querySelector("[data-answer='0']").textContent = currentQuestion.answers[0];
    document.querySelector("[data-answer='1']").textContent = currentQuestion.answers[1];
    document.querySelector("[data-answer='2']").textContent = currentQuestion.answers[2];
    document.querySelector("[data-answer='3']").textContent = currentQuestion.answers[3];
    results.textContent = "";
    answered = false;
}

//will check answeres 
function grader(clicked) {
    if (clicked.target.classList.contains("answer-btn") && !answered) {
        const selectedAnswer = Number(clicked.target.getAttribute("data-answer"));

        //adds a point if correct
        if (selectedAnswer === drTrivia[questionNumber].correct) {
            score += 1;
            document.body.style.backgroundColor = feedbackMess.correct.bg;
            results.textContent = feedbackMess.correct.message;
        } else {
            document.body.style.backgroundColor = feedbackMess.incorrect.bg;
            results.textContent = feedbackMess.incorrect.message;
        }

        scoreNum.textContent = "Score: " + score;

        //stops from scoring twice
        answered = true;
    }
}

//adds Enter button for next page
function nextQuestion(pressEnter) {

    if (pressEnter.key === "Enter" && answered) {
        pressEnter.preventDefault();
        questionNumber += 1;
        // Checks if there are more questions left.
        if (questionNumber < drTrivia.length) {
            quiz();
        } else {
            finalScore();
        }
    }
}

//calculate percentage and show results
function finalScore() {

    //percentage of correct answsers
    percentage = Math.round((score / drTrivia.length) * 100);

    //performance messages
    if (score === drTrivia.length) {
        performance = "You know the Doctor";
    } else if (percentage >= 60) {
        performance = "I see you're a fan";
    } else {
        performance = "You should watch Doctor Who. It's a good show";
    }

    //changes color if right or wrong
    if (percentage >= 60) {
        document.body.style.backgroundColor = feedbackMess.correct.bg;
    } else {
        document.body.style.backgroundColor = feedbackMess.incorrect.bg;
    }

    //shows final score
    questionNum.textContent = "Quiz Complete!";
    question.textContent = percentage + "%";
    scoreNum.textContent = "Score: " + score + " out of " + drTrivia.length;
    results.textContent = performance;
    buttons.style.display = "none";
    instructions.textContent = "Refresh if you like to start again.";

    //stops from continuing after the quiz ends
    answered = false;
}

buttons.addEventListener("click", grader);
document.addEventListener("keydown", nextQuestion);
quiz();

/*I had a rough idea what I wanted when i started this code so I began with the first set of variables at the top, for my html. The second set of variables were added to adjust to my needs 
as i created the functions. The last set were used to store information for the quiz and messages/colors depending if the questions were answered correct or not, the moodSwitch project gave 
that idea. 

I felt abit overwhelmed when i was designing my functions so I decided to split them up into several that my code can call upon when needed. the first was used to display the quiz itself,
plus i noticed that my questions started with 0 so i had to fix that. The second was used to check if the question was correct when clicked, with added color for feedback if the question
was right or wrong. Third was to meet the requirment of the rubric, I used another online quiz as reference so decided to add an enter key to get to the next question. The final function was
created to score and show results. I went back to my quizGame code to help me figure this out and updated it.*/ 