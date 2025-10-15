const question = document.querySelector(".question");
const answers = document.querySelector(".answers");
const spnQtd = document.querySelector(".spnQtd");
const textFinish = document.querySelector(".finish span");
const content = document.querySelector(".content");
const contentFinish = document.querySelector(".finish");
const btnRestart = document.querySelector(".finish button");
const main = document.querySelector("main");
const startScreen = document.querySelector(".start-screen");
const btnStart = document.getElementById("btnStart");
if (btnStart) {
  btnStart.onclick = () => {
    startScreen.style.display = "none";
    main.style.display = "flex";
    content.style.display = "flex";
    contentFinish.style.display = "none";
    currentIndex = 0;
    questionsCorrect = 0;
    loadQuestion();
  };
}

import questions from "./questions.js";

let currentIndex = 0;
let questionsCorrect = 0;

btnRestart.onclick = () => {
  content.style.display = "flex";
  contentFinish.style.display = "none";

  currentIndex = 0;
  questionsCorrect = 0;
  loadQuestion();
};

function nextQuestion(e) {
  if (e.target.getAttribute("data-correct") === "true") { 
    questionsCorrect++;
  }

  if (currentIndex < questions.length - 1) {
    currentIndex++;
    loadQuestion();
  } else {
    finish();
  }
}

function finish() {
  let message = "";

  const total = questions.length;
  const score = questionsCorrect;

  if (score === 0) {
    message = "Não tem problema! Cada tentativa é uma chance de melhorar sua rotina!  Tente definir um horário fixo para acordar e dormir. isso já ajuda muito sua rotina!";
  } else if (score <= total * 0.4) {
    message = "Você pode melhorar sua rotina, continue tentando! Experimente estabelecer pequenas metas diárias, como estudar ou praticar algo por 15 minutos.";
  } else if (score <= total * 0.7) {
    message = "Bom trabalho! Sua rotina está no caminho certo! Agora tente manter constância, ajustando seus horários e descansos.";
  } else {
    message = "Excelente! Sua rotina está super equilibrada! Continue assim e lembre-se de reservar tempo para relaxar e se cuidar.";
  }

  textFinish.innerHTML = `
    Você acertou ${score} de ${total}.<br>
    <strong>${message}</strong>
  `;

  content.style.display = "none";
  contentFinish.style.display = "flex";
}


function loadQuestion() {
  spnQtd.innerHTML = `${currentIndex + 1}/${questions.length}`;
  const item = questions[currentIndex];
  answers.innerHTML = "";
  question.innerHTML = item.question;

  item.answers.forEach((answer) => {
    const div = document.createElement("div");

    div.innerHTML = `
    <button class="answer" data-correct="${answer.correct}">
      ${answer.option}
    </button>
    `;

    answers.appendChild(div);
  });

  document.querySelectorAll(".answer").forEach((item) => {
    item.addEventListener("click", nextQuestion);
  });
}

// O quiz só começa após clicar em "Começar"