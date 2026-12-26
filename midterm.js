
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

const renderGreeting = () => {
  const heading = document.getElementById('greeting');
  if (!heading) return;
  heading.textContent = `${getGreeting()}, fellow musician! 🎸`;
};

document.addEventListener('DOMContentLoaded', () => {
  renderGreeting();
});

const decodeHtml = (html) => {
  const textarea = document.createElement('textarea');
  textarea.innerHTML = html;
  return textarea.value;
};
 
const shuffle = (array) => {
  const copy = [...array]; //
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
 
const renderTriviaQuestion = (questionData) => {
  const { question, correct_answer: correctAnswer, incorrect_answers: incorrectAnswers } = questionData;
 
  const allOptions = shuffle([correctAnswer, ...incorrectAnswers]);
 
  document.getElementById('trivia-question').innerHTML = `🎵 ${decodeHtml(question)}`;
  document.getElementById('trivia-feedback').textContent = '';
 
  document.getElementById('trivia-options').innerHTML = allOptions
    .map((option) => `<button class="trivia-option" data-answer="${decodeHtml(option)}">${decodeHtml(option)}</button>`)
    .join('');
 
  document.getElementById('trivia-options').addEventListener('click', (event) => {
    const button = event.target.closest('.trivia-option');
    if (!button) return;
 
    const isCorrect = button.dataset.answer === decodeHtml(correctAnswer);
    document.getElementById('trivia-feedback').textContent = isCorrect
      ? '✅ Correct! Nice ear for music trivia.'
      : `❌ Not quite — the correct answer was "${decodeHtml(correctAnswer)}".`;
 
    document.querySelectorAll('.trivia-option').forEach((btn) => { btn.disabled = true; });
  }, { once: true });
};
 
const loadTriviaQuestion = () => {
  document.getElementById('trivia-question').textContent = 'Loading question...';
  document.getElementById('trivia-options').innerHTML = '';
  document.getElementById('trivia-feedback').textContent = '';
 
  fetch('https://opentdb.com/api.php?amount=1&category=12&type=multiple')
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((data) => {
      const [firstQuestion, ...rest] = data.results;
      renderTriviaQuestion(firstQuestion);
    })
    .catch((error) => {
      console.warn('Trivia API unavailable:', error);
      document.getElementById('trivia-question').textContent = '⚠️ Could not load a question right now. Try again!';
      document.getElementById('trivia-options').innerHTML = '';
    });
};
 
document.addEventListener('DOMContentLoaded', () => {
  loadTriviaQuestion();
  document.getElementById('trivia-next').addEventListener('click', loadTriviaQuestion);
});
