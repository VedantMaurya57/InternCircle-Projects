
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Machine Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["Python", "CSS", "Java", "C++"],
        answer: 1
    },
    {
        question: "Which language makes websites interactive?",
        options: ["HTML", "SQL", "JavaScript", "CSS"],
        answer: 2
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: 0
    },
    {
        question: "Which of these is a programming language?",
        options: ["Windows", "Python", "Google", "Chrome"],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in Python?",
        options: ["//", "<!-- -->", "#", "/* */"],
        answer: 2
    },
    {
        question: "What does DBMS stand for?",
        options: [
            "Data Backup Management System",
            "Database Management System",
            "Digital Base Machine Software",
            "Database Making Software"
        ],
        answer: 1
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },
    {
        question: "Which data type stores True or False?",
        options: ["String", "Integer", "Boolean", "Float"],
        answer: 2
    },
    {
        question: "Which company developed Python?",
        options: ["Microsoft", "Google", "Apple", "Python Software Foundation community; originally created by Guido van Rossum"],
        answer: 3
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const questionNumber = document.getElementById("questionNumber");
const scoreElement = document.getElementById("score");
const progress = document.getElementById("progress");
const nextBtn = document.getElementById("nextBtn");

const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

function showQuestion() {
    const current = questions[currentQuestion];

    questionElement.textContent = current.question;
    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreElement.textContent = `Score: ${score}`;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsElement.innerHTML = "";

    nextBtn.disabled = true;

    current.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option-btn");

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        optionsElement.appendChild(button);
    });
}

function selectAnswer(selectedIndex) {
    const current = questions[currentQuestion];
    const optionButtons = document.querySelectorAll(".option-btn");

    optionButtons.forEach((button, index) => {
        button.disabled = true;

        if (index === current.answer) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && selectedIndex !== current.answer) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === current.answer) {
        score++;
        scoreElement.textContent = `Score: ${score}`;
    }

    nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    document.getElementById("finalScore").textContent =
        `${score} / ${questions.length}`;

    let message = "";

    if (score >= 8) {
        message = "Excellent work! You're a coding star! 🌟";
    } else if (score >= 5) {
        message = "Good job! Keep learning and improving! 👏";
    } else {
        message = "Nice try! Practice makes progress! 💪";
    }

    document.getElementById("resultMessage").textContent = message;
}

document.getElementById("restartBtn").addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;

    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
});

showQuestion();
