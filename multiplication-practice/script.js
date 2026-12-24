let n;
let x;

const question = document.getElementById('question');
const form = document.getElementById('answerForm');
const answerInput = document.getElementById('answer');
const feedback = document.getElementById('feedback');

function showQuestion() {
  x = Math.floor(Math.random() * 20) + 1;
  n = Math.floor(Math.random() * 10) + 1;
  question.textContent = `${x} × ${n} = ?`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (Number(answerInput.value) === x * n) {
    feedback.textContent = 'Correct!';
    showQuestion();
    answerInput.value = '';
    answerInput.focus();
  } else {
    feedback.textContent = 'Not quite. Try again.';
    answerInput.select();
  }
});

showQuestion();
