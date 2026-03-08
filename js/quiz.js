const quizData = [
    { question: "Du hast das Recht, online gekaufte Waren innerhalb von 14 Tagen zurückzugeben.", answer: "ja" },
    { question: "Gewährleistung gilt nur, wenn der Käufer den Mangel sofort meldet.", answer: "nein" },
    { question: "Du musst jeden Vertrag, den du online abschließt, schriftlich bestätigen.", answer: "nein" },
    { question: "Datenschutzgesetze schützen deine persönlichen Daten beim Online-Shopping.", answer: "ja" },
    { question: "Ein Händler darf die Rückgabe verweigern, wenn du das Produkt innerhalb der Frist zurückschickst.", answer: "nein" }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const feedbackEl = document.getElementById("feedback");
const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");

function loadQuestion() {
    feedbackEl.textContent = "";
    const current = quizData[currentQuestion];
    questionEl.textContent = current.question;
}

function checkAnswer(answer) {
    const correct = quizData[currentQuestion].answer;

    feedbackEl.classList.remove("richtig", "falsch");

    if(answer === correct) {
        feedbackEl.textContent = "Richtig!";
        feedbackEl.classList.add("richtig");
        score++;
    } else {
        feedbackEl.textContent = "Leider falsch!";
        feedbackEl.classList.add("falsch");
    }

    currentQuestion++;

    if(currentQuestion < quizData.length) {
        setTimeout(loadQuestion, 1000);
    } else {
        setTimeout(showResult, 1000);
    }
}

function showResult() {
    quizEl.style.display = "none";
    resultEl.style.display = "block";
    scoreEl.textContent = `Du hast ${score} von ${quizData.length} Fragen richtig beantwortet.`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    quizEl.style.display = "block";
    resultEl.style.display = "none";
    loadQuestion();
}

yesBtn.addEventListener("click", () => checkAnswer("ja"));
noBtn.addEventListener("click", () => checkAnswer("nein"));

loadQuestion();