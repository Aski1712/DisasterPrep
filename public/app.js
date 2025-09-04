// Mascot tips
const mascotTips = [
  "Always listen to your teacher during a drill!",
  "Keep your emergency kit ready.",
  "Help your friends if they are scared.",
  "Practice makes perfect—do drills often!",
  "Stay calm and think before you act.",
  "Know your safe spots at home and school.",
  "If you feel an earthquake, protect your head!",
  "Never touch electrical wires after a flood.",
  "If you hear a tsunami warning, move to higher ground!"
];
function randomMascotTip() {
  const tip = mascotTips[Math.floor(Math.random() * mascotTips.length)];
  document.getElementById('mascot-tip').textContent = tip;
}
const mascot = document.getElementById('mascot');
if (mascot) mascot.onclick = randomMascotTip;

// Text-to-speech for tips
function speakTip(text) {
  if ('speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1.1;
    window.speechSynthesis.speak(utter);
  } else {
    alert('Sorry, your browser does not support text-to-speech.');
  }
}

// Quiz logic (multi-question, next button, badge)
const quizQuestions = [
  {
    q: "What should you do during an earthquake?",
    options: [
      { key: 'a', text: "Run outside" },
      { key: 'b', text: "Drop, Cover, and Hold On" },
      { key: 'c', text: "Stand near windows" }
    ],
    answer: 'b',
    correctMsg: "✅ Correct! Drop, Cover, and Hold On is the safest action.",
    wrongMsg: "❌ Try again! Remember: Drop, Cover, and Hold On."
  },
  {
    q: "What should you do if you see flood water?",
    options: [
      { key: 'a', text: "Walk or drive through it" },
      { key: 'b', text: "Move to higher ground" },
      { key: 'c', text: "Swim for fun" }
    ],
    answer: 'b',
    correctMsg: "✅ Correct! Move to higher ground and stay safe.",
    wrongMsg: "❌ Never walk or drive through flood water!"
  },
  {
    q: "If there is a fire, what should you do?",
    options: [
      { key: 'a', text: "Stop, Drop, and Roll" },
      { key: 'b', text: "Hide under the bed" },
      { key: 'c', text: "Open all windows" }
    ],
    answer: 'a',
    correctMsg: "✅ Correct! Stop, Drop, and Roll helps put out flames.",
    wrongMsg: "❌ Remember: Stop, Drop, and Roll!"
  },
  {
    q: "What should you do if you hear a cyclone warning?",
    options: [
      { key: 'a', text: "Go outside to watch" },
      { key: 'b', text: "Stay indoors and away from windows" },
      { key: 'c', text: "Fly a kite" }
    ],
    answer: 'b',
    correctMsg: "✅ Correct! Stay indoors and away from windows.",
    wrongMsg: "❌ Stay indoors and away from windows during a cyclone!"
  },
  {
    q: "What should you do if you hear a tsunami warning?",
    options: [
      { key: 'a', text: "Go to the shore to watch" },
      { key: 'b', text: "Move to higher ground immediately" },
      { key: 'c', text: "Go swimming" }
    ],
    answer: 'b',
    correctMsg: "✅ Correct! Move to higher ground immediately.",
    wrongMsg: "❌ Move to higher ground immediately!"
  }
];

let quizState = {
  current: 0,
  correct: 0,
  answered: false
};

function renderQuiz() {
  const q = quizQuestions[quizState.current];
  document.getElementById('quiz-question').textContent = q.q;
  const optionsDiv = document.getElementById('quiz-options');
  optionsDiv.innerHTML = '';
  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.textContent = `${opt.key.toUpperCase()}. ${opt.text}`;
    btn.onclick = () => checkQuiz(opt.key);
    btn.disabled = quizState.answered;
    optionsDiv.appendChild(btn);
  });
  document.getElementById('quiz-result').textContent = '';
  document.getElementById('next-btn').classList.add('hidden');
}

function checkQuiz(answer) {
  if (quizState.answered) return;
  const q = quizQuestions[quizState.current];
  const result = document.getElementById('quiz-result');
  if (answer === q.answer) {
    result.textContent = q.correctMsg;
    result.style.color = '#059669';
    quizState.correct++;
  } else {
    result.textContent = q.wrongMsg;
    result.style.color = '#b91c1c';
  }
  quizState.answered = true;
  // Disable all option buttons
  Array.from(document.getElementById('quiz-options').children).forEach(btn => btn.disabled = true);
  document.getElementById('next-btn').classList.remove('hidden');
  if (quizState.current === quizQuestions.length - 1) {
    document.getElementById('next-btn').textContent = 'See Result';
  } else {
    document.getElementById('next-btn').textContent = 'Next';
  }
}

function nextQuiz() {
  if (quizState.current < quizQuestions.length - 1) {
    quizState.current++;
    quizState.answered = false;
    renderQuiz();
  } else {
    showQuizResult();
  }
}

function showQuizResult() {
  document.getElementById('quiz-question').textContent = `Quiz Complete!`;
  document.getElementById('quiz-options').innerHTML = '';
  document.getElementById('quiz-result').textContent = '';
  document.getElementById('next-btn').classList.add('hidden');
  document.getElementById('quiz-score').textContent = `You got ${quizState.correct} out of ${quizQuestions.length} correct!`;
  // Badge for perfect score
  const badgeDiv = document.getElementById('quiz-badge');
  if (quizState.correct === quizQuestions.length) {
    badgeDiv.innerHTML = '<span style="font-size:2.2rem;">🏅</span><br><b>Disaster Master!</b><br>Perfect Score!';
    badgeDiv.classList.remove('hidden');
  } else {
    badgeDiv.innerHTML = '';
    badgeDiv.classList.add('hidden');
  }
  // Save score
  localStorage.setItem('quizScore', quizState.correct);
}

function resetProgress() {
  localStorage.removeItem('quizScore');
  quizState.current = 0;
  quizState.correct = 0;
  quizState.answered = false;
  document.getElementById('quiz-badge').classList.add('hidden');
  renderQuiz();
  updateQuizScore();
  document.getElementById('quiz-result').textContent = '';
}

function updateQuizScore() {
  const score = Number(localStorage.getItem('quizScore') || 0);
  const scoreDiv = document.getElementById('quiz-score');
  if (scoreDiv) {
    scoreDiv.textContent = `Your Last Quiz Score: ${score}`;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  updateQuizScore();
  randomMascotTip();
  renderQuiz();
  document.getElementById('next-btn').onclick = nextQuiz;
});

// --- Interactive Earthquake Drill ---
const drillSteps = [
  {
    text: "The ground starts shaking! What do you do first?",
    choices: [
      { key: 'a', text: "Run outside", correct: false },
      { key: 'b', text: "Drop, Cover, and Hold On", correct: true },
      { key: 'c', text: "Stand near windows", correct: false }
    ],
    feedback: {
      correct: "Correct! Drop, Cover, and Hold On is safest.",
      wrong: "Not safe! You should Drop, Cover, and Hold On."
    }
  },
  {
    text: "Where should you take cover?",
    choices: [
      { key: 'a', text: "Under a sturdy desk or table", correct: true },
      { key: 'b', text: "In a doorway", correct: false },
      { key: 'c', text: "Next to a window", correct: false }
    ],
    feedback: {
      correct: "Correct! Under a sturdy desk or table is best.",
      wrong: "Not safe! Avoid windows and doorways."
    }
  },
  {
    text: "What should you protect during the shaking?",
    choices: [
      { key: 'a', text: "Your head and neck", correct: true },
      { key: 'b', text: "Your shoes", correct: false },
      { key: 'c', text: "Your backpack", correct: false }
    ],
    feedback: {
      correct: "Correct! Protect your head and neck.",
      wrong: "Not safe! Your head and neck are most important."
    }
  },
  {
    text: "After the shaking stops, what should you do?",
    choices: [
      { key: 'a', text: "Leave the building calmly", correct: true },
      { key: 'b', text: "Run and push others", correct: false },
      { key: 'c', text: "Stay inside forever", correct: false }
    ],
    feedback: {
      correct: "Correct! Leave calmly and safely.",
      wrong: "Not safe! Leave calmly after shaking stops."
    }
  }
];

let drillState = {
  current: 0,
  correct: 0,
  started: false,
  timer: null,
  timeLeft: 20,
  completed: false
};

function startDrill() {
  drillState.current = 0;
  drillState.correct = 0;
  drillState.started = true;
  drillState.completed = false;
  drillState.timeLeft = 20;
  document.getElementById('drill-area').classList.remove('hidden');
  document.getElementById('drill-badge').classList.add('hidden');
  renderDrillStep();
  startDrillTimer();
}

function renderDrillStep() {
  const step = drillSteps[drillState.current];
  document.getElementById('drill-step').textContent = step.text;
  const choicesDiv = document.getElementById('drill-choices');
  choicesDiv.innerHTML = '';
  step.choices.forEach(opt => {
    const btn = document.createElement('button');
    btn.textContent = `${opt.key.toUpperCase()}. ${opt.text}`;
    btn.onclick = () => checkDrillChoice(opt.correct);
    btn.disabled = drillState.completed;
    choicesDiv.appendChild(btn);
  });
  document.getElementById('drill-feedback').textContent = '';
  document.getElementById('next-drill-btn').classList.add('hidden');
  // Animate shaking
  document.getElementById('drill-area').style.animation = 'shake 0.5s';
  setTimeout(() => { document.getElementById('drill-area').style.animation = ''; }, 600);
}

function checkDrillChoice(isCorrect) {
  const feedbackDiv = document.getElementById('drill-feedback');
  if (isCorrect) {
    feedbackDiv.textContent = drillSteps[drillState.current].feedback.correct;
    feedbackDiv.style.color = '#059669';
    drillState.correct++;
  } else {
    feedbackDiv.textContent = drillSteps[drillState.current].feedback.wrong;
    feedbackDiv.style.color = '#b91c1c';
  }
  // Disable all option buttons
  Array.from(document.getElementById('drill-choices').children).forEach(btn => btn.disabled = true);
  document.getElementById('next-drill-btn').classList.remove('hidden');
  if (drillState.current === drillSteps.length - 1) {
    document.getElementById('next-drill-btn').textContent = 'Finish Drill';
  } else {
    document.getElementById('next-drill-btn').textContent = 'Next';
  }
}

function nextDrillStep() {
  if (drillState.current < drillSteps.length - 1) {
    drillState.current++;
    renderDrillStep();
  } else {
    finishDrill();
  }
}

function startDrillTimer() {
  drillState.timeLeft = 20;
  updateDrillTimer();
  if (drillState.timer) clearInterval(drillState.timer);
  drillState.timer = setInterval(() => {
    drillState.timeLeft--;
    updateDrillTimer();
    if (drillState.timeLeft <= 0) {
      clearInterval(drillState.timer);
      finishDrill(true);
    }
  }, 1000);
}

function updateDrillTimer() {
  document.getElementById('drill-timer').textContent = `⏰ Time Left: ${drillState.timeLeft}s`;
}

function finishDrill(timeout) {
  drillState.completed = true;
  if (drillState.timer) clearInterval(drillState.timer);
  document.getElementById('drill-step').textContent = timeout ? '⏰ Time is up!' : 'Drill Complete!';
  document.getElementById('drill-choices').innerHTML = '';
  document.getElementById('drill-feedback').textContent = `You got ${drillState.correct} out of ${drillSteps.length} correct!`;
  document.getElementById('next-drill-btn').classList.add('hidden');
  // Badge for perfect drill
  const badgeDiv = document.getElementById('drill-badge');
  if (!timeout && drillState.correct === drillSteps.length) {
    badgeDiv.innerHTML = '<span style="font-size:2.2rem;">🎖️</span><br><b>Drill Hero!</b><br>Perfect Drill!';
    badgeDiv.classList.remove('hidden');
    localStorage.setItem('drillHero', '1');
  } else {
    badgeDiv.innerHTML = '';
    badgeDiv.classList.add('hidden');
    localStorage.removeItem('drillHero');
  }
  // Track participation
  localStorage.setItem('drillDone', '1');

  // --- Leaderboard Feature ---
  let leaderboard = JSON.parse(localStorage.getItem('drillLeaderboard') || '[]');
  let username = localStorage.getItem('username') || 'Anonymous';
  leaderboard.push({ name: username, score: drillState.correct, date: new Date().toLocaleString() });
  leaderboard = leaderboard.sort((a, b) => b.score - a.score).slice(0, 10); // Top 10
  localStorage.setItem('drillLeaderboard', JSON.stringify(leaderboard));

  // Show leaderboard
  let leaderboardHtml = '<h3 style="margin-top:1.5rem;">🏆 Drill Leaderboard</h3>';
  leaderboardHtml += '<ol style="text-align:left; font-size:1.08rem;">';
  leaderboard.forEach((entry, i) => {
    leaderboardHtml += `<li><b>${entry.name}</b> - ${entry.score} / ${drillSteps.length} <span style='color:#888;font-size:0.95em;'>(${entry.date})</span></li>`;
  });
  leaderboardHtml += '</ol>';
  document.getElementById('drill-feedback').innerHTML += leaderboardHtml;
}

window.addEventListener('DOMContentLoaded', () => {
  // ...existing code...
  // Drill event listeners
  const startBtn = document.getElementById('start-drill-btn');
  if (startBtn) startBtn.onclick = startDrill;
  const nextBtn = document.getElementById('next-drill-btn');
  if (nextBtn) nextBtn.onclick = nextDrillStep;
});

function showAlert() {
  const alertArea = document.getElementById('alert-area');
  alertArea.classList.toggle('hidden');
  if (!alertArea.classList.contains('hidden')) {
    alertArea.textContent = '🚨 Sample Alert: Earthquake warning in your area!';
    alertArea.style.animation = 'shake 0.5s';
    setTimeout(() => { alertArea.style.animation = ''; }, 600);
  } else {
    alertArea.textContent = '';
    alertArea.style.animation = '';
  }
}
