const quizContainer = document.getElementById('quiz');
let checkCategory = "";
let checkDifficulty = "";
let checkType = "";

const category = {
  "Book": 10,
  "Film": 11,
  "Music": 12,
  "Sport": 21,
  "ICT": 18,
  "Math": 19,
};

const type = {
  "Multiple": "multiple",
  "Boolean": "boolean",
  "1": ""
};

function setCategory(cat, event) {
  checkCategory = cat;
  document.querySelectorAll("#categories button").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
}

function setDifficulty(diff, event) {
  checkDifficulty = diff;
  document.querySelectorAll("#difficulties button").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
}

function setType(typ, event) {
  checkType = typ;
  document.querySelectorAll("#type button").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
}

async function loadQuiz() {
  if (!checkCategory || !checkDifficulty || !checkType) {
    alert('Please choose Category, Difficulty, and Type');
    return;
  }

  quizContainer.innerHTML = `<p>Loading ${checkDifficulty} ${checkCategory} questions...</p>`;


  let url = `https://opentdb.com/api.php?amount=10&category=${category[checkCategory]}&difficulty=${checkDifficulty}`;
  if (type[checkType]) {
    url += `&type=${type[checkType]}`;
  }

  const res = await fetch(url);
  const data = await res.json();
  const questions = data.results;

  if (!questions.length) {
    quizContainer.innerHTML = `<p>No questions found for this selection.</p>`;
    return;
  }

  let html = "";

  questions.forEach((q, index) => {
    let answers = [...q.incorrect_answers, q.correct_answer];
    answers.sort(() => Math.random() - 0.5);

    html += `
      <div class="container text-center quiz">



        <div class="question">
          ${index + 1}. ${q.question}
        </div>
        <div class="row answers">
          ${answers.map(ans => `
            <div class="col" onclick="checkAnswer(this, '${q.correct_answer.replace(/'/g, "\\'")}')">
              ${ans}
            </div>`).join('')}
        </div>
      </div>
    `;
  });

  quizContainer.innerHTML = html;
}

function checkAnswer(selected, correct) {
  const allOptions = selected.parentElement.querySelectorAll('.col');

  allOptions.forEach(opt => {
    opt.style.pointerEvents = "none";
    if (opt.innerText === correct) {
      opt.classList.add('correct');
    } else if (opt === selected) {
      opt.classList.add('wrong');
    }
  });
}



