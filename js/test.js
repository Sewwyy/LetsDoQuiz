const quizContainer = document.getElementById('quiz');
let checkCategory = "";
let checkDifficulty = "";
let score = 0;
let questionCount = 0;

const category = {
  "Book": 10,
  "Film": 11,
  "Music": 12,
  "Sport": 21,
};

// chọn category
function setCategory(cat) {
  checkCategory = cat;
  document.querySelectorAll("#categories button").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
}

// chọn độ khó
function setDifficulty(diff) {
  checkDifficulty = diff;
  document.querySelectorAll("#difficulties button").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
}

// load quiz
async function loadQuiz() {
  if (!checkCategory || !checkDifficulty) {
    alert("Please select both category and difficulty!");
    return;
  }

  score = 0;
  questionCount = 0;

  quizContainer.innerHTML = `<p>Loading ${checkDifficulty} ${checkCategory} questions...</p>`;

  const url = `https://opentdb.com/api.php?amount=10&category=${category[checkCategory]}&difficulty=${checkDifficulty}`;
  const res = await fetch(url);
  const data = await res.json();
  const questions = data.results;

  let html = "";

  questions.forEach((q, index) => {
    let answers = [...q.incorrect_answers, q.correct_answer];
    answers.sort(() => Math.random() - 0.5);

    html += `
      <div class="container text-center quiz mb-4 p-3 border rounded shadow-sm">
        <div class="question mb-3 fw-bold">
          ${index + 1}. ${q.question}
        </div>
        <div class="row answers justify-content-center">
          ${answers.map(ans => `
            <div class="col-5 col-md-3 m-2 p-2 border rounded answer-option"
              onclick="checkAnswer(this, '${q.correct_answer.replace(/'/g, "\\'")}')">
              ${ans}
            </div>`).join('')}
        </div>
      </div>
    `;
  });

  quizContainer.innerHTML = html;
}

// check answer + tính điểm
function checkAnswer(selected, correct) {
  const allOptions = selected.parentElement.querySelectorAll('.answer-option');
  questionCount++;

  allOptions.forEach(opt => {
    opt.style.pointerEvents = "none"; 
    if (opt.innerHTML === correct) {
      opt.classList.add('correct');
      if (opt === selected) score++;
    } else if (opt === selected) {
      opt.classList.add('wrong');
    }
  });

  // nếu làm xong hết 10 câu thì hiện điểm
  if (questionCount === 10) {
    setTimeout(() => {
      quizContainer.innerHTML = `
        <div class="text-center my-5">
          <h2>🎉 Quiz Completed!</h2>
          <p class="fs-4">Your Score: <strong>${score}/10</strong></p>
          <button class="btn btn-dark" onclick="loadQuiz()">Play Again</button>
        </div>
      `;
    }, 800);
  }
}