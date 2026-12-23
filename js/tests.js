/* PravaTest AI — Practice Test Logic */

let currentQuestions = [];
let currentIndex = 0;
let userAnswers = [];
let testFinished = false;

function startTest(mode, category) {
  let pool = [...QUESTIONS];
  
  if (mode === 'category' && category) {
    pool = pool.filter(q => q.category === category);
  } else if (mode === 'wrong') {
    const wrongIds = getWrongQuestions();
    pool = pool.filter(q => wrongIds.includes(q.id));
    if (pool.length === 0) {
      alert(t('empty') + ' — ' + t('test_wrong'));
      return;
    }
  }
  
  // Shuffle
  pool = pool.sort(() => Math.random() - 0.5);
  
  // Limit to 10 for practice
  currentQuestions = pool.slice(0, Math.min(10, pool.length));
  currentIndex = 0;
  userAnswers = new Array(currentQuestions.length).fill(null);
  testFinished = false;
  
  document.getElementById('testSelect').classList.add('hidden');
  document.getElementById('testArea').classList.remove('hidden');
  document.getElementById('testResult').classList.add('hidden');
  
  renderQuestion();
}

function renderQuestion() {
  const q = currentQuestions[currentIndex];
  const lang = currentLang;
  const total = currentQuestions.length;
  
  document.getElementById('qProgress').textContent = `${t('test_question')} ${currentIndex + 1} ${t('test_of')} ${total}`;
  document.getElementById('progressFill').style.width = `${((currentIndex + 1) / total) * 100}%`;
  
  document.getElementById('qText').textContent = q.text[lang] || q.text.en;
  
  const optionsEl = document.getElementById('qOptions');
  optionsEl.innerHTML = '';
  
  const opts = q.options[lang] || q.options.en;
  const letters = ['A', 'B', 'C', 'D'];
  const answered = userAnswers[currentIndex] !== null;
  
  opts.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'option';
    if (answered) {
      if (i === q.correct) div.classList.add('correct');
      else if (i === userAnswers[currentIndex] && i !== q.correct) div.classList.add('incorrect');
      if (i === userAnswers[currentIndex]) div.classList.add('selected');
    } else if (userAnswers[currentIndex] === i) {
      div.classList.add('selected');
    }
    
    div.innerHTML = `<span class="option-letter">${letters[i]}</span><span>${opt}</span>`;
    
    if (!answered && !testFinished) {
      div.addEventListener('click', () => selectOption(i));
    }
    optionsEl.appendChild(div);
  });
  
  // Explanation
  const exp = document.getElementById('qExplanation');
  if (answered) {
    const isCorrect = userAnswers[currentIndex] === q.correct;
    exp.className = 'explanation show ' + (isCorrect ? 'correct-exp' : 'incorrect-exp');
    exp.innerHTML = `<strong>${t('test_explanation')}:</strong> ${q.explanation[lang] || q.explanation.en}`;
  } else {
    exp.className = 'explanation';
    exp.innerHTML = '';
  }
  
  // Buttons
  document.getElementById('btnPrev').disabled = currentIndex === 0;
  const isLast = currentIndex === total - 1;
  document.getElementById('btnNext').textContent = isLast ? t('test_finish') : t('test_next');
  document.getElementById('btnCheck').style.display = answered ? 'none' : 'inline-flex';
  document.getElementById('btnNext').style.display = answered || testFinished ? 'inline-flex' : 'none';
}

function selectOption(index) {
  if (userAnswers[currentIndex] !== null) return;
  userAnswers[currentIndex] = index;
  
  // Visual only until check
  document.querySelectorAll('#qOptions .option').forEach((el, i) => {
    el.classList.toggle('selected', i === index);
  });
}

function checkAnswer() {
  if (userAnswers[currentIndex] === null) return;
  
  const q = currentQuestions[currentIndex];
  const isCorrect = userAnswers[currentIndex] === q.correct;
  
  if (!isCorrect) {
    addWrongQuestion(q.id);
  } else {
    removeWrongQuestion(q.id);
  }
  
  renderQuestion();
}

function nextQuestion() {
  if (currentIndex < currentQuestions.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    finishTest();
  }
}

function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
}

function finishTest() {
  testFinished = true;
  let correct = 0;
  currentQuestions.forEach((q, i) => {
    if (userAnswers[i] === q.correct) correct++;
  });
  
  saveTestResult(correct, currentQuestions.length);
  
  document.getElementById('testArea').classList.add('hidden');
  document.getElementById('testResult').classList.remove('hidden');
  
  const pct = Math.round((correct / currentQuestions.length) * 100);
  document.getElementById('resultScore').textContent = pct + '%';
  document.getElementById('resultCorrect').textContent = correct;
  document.getElementById('resultIncorrect').textContent = currentQuestions.length - correct;
  document.getElementById('resultTotal').textContent = currentQuestions.length;
}

function retryTest() {
  document.getElementById('testResult').classList.add('hidden');
  document.getElementById('testSelect').classList.remove('hidden');
}

// Expose for HTML
window.startTest = startTest;
window.checkAnswer = checkAnswer;
window.nextQuestion = nextQuestion;
window.prevQuestion = prevQuestion;
window.retryTest = retryTest;
