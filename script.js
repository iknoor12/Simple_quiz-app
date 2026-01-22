const quizData = [
    {
        question: "Which language is used to style web pages?",
        a: "HTML",
        b: "CSS",
        c: "Python",
        d: "Java",
        correct: "b"
    }, 
    {
        question: "Which tag is used for JavaScript?",
        a: "<js>",
        b: "<javascript>",
        c: "<script>",
        d: "<code>",
        correct: "c"
    }, 
    {
        question: "Which symbol is used for comments in JavaScript?",
        a: "//",
        b: "##",
        c: "<!-- -->",
        d: "**",
        correct: "a"
    },
    {
        question: "Which method is used to select an element by ID in JavaScript?",
        a: "getElementByClass()",
        b: "querySelectorAll()",
        c: "getElementById()",
        d: "getElementsByName()",
        correct: "c"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        a: "int",
        b: "var",
        c: "string",
        d: "float",
        correct: "b"
    }
]

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answerEls = document.querySelectorAll(".answer");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const nextBtn = document.getElementById("nextBtn");

loadQuiz();

function loadQuiz(){
    deselectAnswers();

    const currentQuiz = quizData[currentQuestion];

    questionEl.innerText = currentQuiz.question;
    a_text.innerText = currentQuiz.a;
    b_text.innerText = currentQuiz.b;
    c_text.innerText = currentQuiz.c;
    d_text.innerText = currentQuiz.d;
}

function getSelectedAnswer() {

    let selectedAnswer;

    answerEls.forEach((answer) => {
        if (answer.checked) {
            selectedAnswer = answer.id;
        }
    });

    return selectedAnswer;
}

function deselectAnswers() {
    answerEls.forEach((input) => {
        input.checked = false;
    });
}

nextBtn.addEventListener("click", () => {
    const selectedAnswer = getSelectedAnswer();

    if(selectedAnswer === null) {
        alert("Please select an answer before continuing!");
        return;
    }

    if(selectedAnswer === quizData[currentQuestion].correct){
        score ++;
    }

    currentQuestion++;

    if(currentQuestion < quizData.length){
        loadQuiz();
    } else {
        document.querySelector(".quiz-container").innerHTML = `
            <h2>Quiz Completed!</h2>
            <p>Your Score: ${score} / ${quizData.length}</p>
            <button onclick="location.reload()">Restart Quiz</button>
        `;
    }
});