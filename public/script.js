// --- Alerts Page Interactivity ---
if (window.location.pathname.endsWith('alerts.html')) {
  // Alert data
  const alertTemplates = {
    earthquake: {
      icon: '🌎',
      message: 'Earthquake Warning! Drop, Cover, and Hold On!',
      checklist: [
        'Drop to the ground',
        'Take cover under sturdy furniture',
        'Hold on until shaking stops',
        'Stay away from windows',
      ]
    },
    flood: {
      icon: '💧',
      message: 'Flood Alert! Move to higher ground immediately.',
      checklist: [
        'Move to higher ground',
        'Avoid walking/driving through water',
        'Keep emergency kit ready',
        'Listen to official alerts',
      ]
    },
    fire: {
      icon: '🔥',
      message: 'Fire Alert! Evacuate calmly and avoid smoke.',
      checklist: [
        'Evacuate calmly',
        'Avoid smoke, crawl low',
        'Test doors for heat',
        'Never use elevators',
      ]
    },
    cyclone: {
      icon: '🌀',
      message: 'Cyclone Alert! Stay indoors and away from windows.',
      checklist: [
        'Stay indoors',
        'Keep away from windows',
        'Secure loose objects',
        'Keep emergency contacts handy',
      ]
    },
    tsunami: {
      icon: '🌊',
      message: 'Tsunami Warning! Move inland and to higher ground.',
      checklist: [
        'Move inland and to higher ground',
        'Follow evacuation routes',
        'Do not go to the shore',
        'Listen to official alerts',
      ]
    }
  };
  const severityColors = {
    advisory: '#38bdf8',
    watch: '#fbbf24',
    warning: '#f87171'
  };
  const alertHistory = [];

  // Show alert simulation
  function showSimulatedAlert() {
    const type = document.getElementById('alert-type-select').value;
    const severity = document.getElementById('alert-severity-select').value;
    const alertArea = document.getElementById('alert-area');
    const template = alertTemplates[type];
    alertArea.innerHTML = `<span style="font-size:2rem;">${template.icon}</span> <b>${template.message}</b><br><span class="severity-badge ${severity}">${severity.charAt(0).toUpperCase() + severity.slice(1)}</span>`;
    alertArea.classList.remove('hidden');
    alertArea.style.background = severityColors[severity];
    alertArea.style.color = '#fff';
    // Play sound (respects mute)
    playAlertSound();
    // Vibrate if supported
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    // Add to history
    const now = new Date();
    alertHistory.unshift({
      icon: template.icon,
      message: template.message,
      severity,
      time: now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      date: now.toLocaleDateString()
    });
    renderAlertHistory();
    renderChecklist(type);
  }

  function renderAlertHistory() {
    const list = document.getElementById('alert-history-list');
    list.innerHTML = '';
    alertHistory.slice(0,5).forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `<span style="font-size:1.2rem;">${item.icon}</span> <b>${item.message}</b> <span class="severity-badge ${item.severity}">${item.severity.charAt(0).toUpperCase() + item.severity.slice(1)}</span> <span style="margin-left:auto;font-size:0.95rem;">${item.time} ${item.date}</span>`;
      list.appendChild(li);
    });
  }

  function renderChecklist(type) {
    const ul = document.getElementById('alert-checklist');
    ul.innerHTML = '';
    alertTemplates[type].checklist.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });
  }

  // Quiz
  const alertQuiz = [
    {
      q: 'You receive a Flood Alert. What should you do?',
      options: ['Go outside to watch', 'Move to higher ground', 'Ignore it'],
      answer: 1
    },
    {
      q: 'A Fire Alert is issued. What is the safest way to exit a smoky room?',
      options: ['Walk upright', 'Crawl low under smoke', 'Wait for rescue'],
      answer: 1
    },
    {
      q: 'You get a Cyclone Alert. What should you do?',
      options: ['Go swimming', 'Stay indoors and away from windows', 'Open all windows'],
      answer: 1
    },
    {
      q: 'You hear a Tsunami Warning. What is the best action?',
      options: ['Go to the beach', 'Move to higher ground immediately', 'Wait and see'],
      answer: 1
    },
    {
      q: 'An Earthquake Warning is issued. What should you do?',
      options: ['Drop, Cover, and Hold On', 'Run outside', 'Stand near a window'],
      answer: 0
    }
  ];
  let alertQuizStep = 0;
  let alertQuizScore = 0;

  function showAlertQuizStep() {
    document.getElementById('alert-quiz-question').textContent = alertQuiz[alertQuizStep].q;
    const optionsDiv = document.getElementById('alert-quiz-options');
    optionsDiv.innerHTML = '';
    alertQuiz[alertQuizStep].options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.textContent = opt;
      btn.onclick = () => handleAlertQuizChoice(idx);
      optionsDiv.appendChild(btn);
    });
    document.getElementById('alert-quiz-feedback').textContent = '';
    document.getElementById('next-alert-quiz-btn').classList.add('hidden');
  }

  function handleAlertQuizChoice(idx) {
    if (idx === alertQuiz[alertQuizStep].answer) {
      document.getElementById('alert-quiz-feedback').textContent = 'Correct!';
      alertQuizScore++;
    } else {
      document.getElementById('alert-quiz-feedback').textContent = 'Not quite. Review the checklist above!';
    }
    document.getElementById('next-alert-quiz-btn').classList.remove('hidden');
    // Disable all buttons
    Array.from(document.getElementById('alert-quiz-options').children).forEach(btn => btn.disabled = true);
  }

  function nextAlertQuizStep() {
    alertQuizStep++;
    if (alertQuizStep < alertQuiz.length) {
      showAlertQuizStep();
    } else {
      showAlertQuizResult();
    }
  }

  function showAlertQuizResult() {
    document.getElementById('alert-quiz-question').textContent = 'Quiz Complete!';
    document.getElementById('alert-quiz-options').innerHTML = '';
    document.getElementById('alert-quiz-feedback').textContent = `You got ${alertQuizScore} out of ${alertQuiz.length} correct.`;
    document.getElementById('next-alert-quiz-btn').classList.add('hidden');
    const badge = document.getElementById('alert-quiz-badge');
    badge.classList.remove('hidden');
    if (alertQuizScore === alertQuiz.length) {
      badge.innerHTML = `🏅 <b>Perfect!</b> You mastered the alert quiz!`;
    } else {
      badge.innerHTML = `🎉 Good job! Try again for a perfect score!`;
    }
  }

  // Event listeners
  document.getElementById('simulate-alert-btn').onclick = showSimulatedAlert;
  document.getElementById('alert-type-select').onchange = function() {
    renderChecklist(this.value);
  };
  document.getElementById('next-alert-quiz-btn').onclick = nextAlertQuizStep;

  // Init
  renderChecklist(document.getElementById('alert-type-select').value);
  showAlertQuizStep();
}
// Shared authentication and navigation logic for DisasterPrep

// --- Auth ---
function getUsers() {
  return JSON.parse(localStorage.getItem('users') || '[]');
}
function setUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}
function getCurrentUser() {
  return JSON.parse(localStorage.getItem('currentUser') || 'null');
}
function setCurrentUser(user) {
  localStorage.setItem('currentUser', JSON.stringify(user));
}
function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
}

// --- Register ---
const registerForm = document.getElementById('register-form');
if (registerForm) {
  registerForm.onsubmit = function(e) {
    e.preventDefault();
    const username = document.getElementById('register-username').value.trim();
    const password = document.getElementById('register-password').value;
    const role = document.getElementById('register-role').value;
    const users = getUsers();
    if (users.find(u => u.username === username)) {
      document.getElementById('register-error').textContent = 'Username already exists.';
      return;
    }
    users.push({ username, password, role });
    setUsers(users);
    setCurrentUser({ username, role });
    window.location.href = 'index.html';
  };
}

// --- Login ---
const loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.onsubmit = function(e) {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) {
      document.getElementById('login-error').textContent = 'Invalid username or password.';
      return;
    }
    setCurrentUser({ username: user.username, role: user.role });
    window.location.href = 'index.html';
  };
}

// --- Navbar ---
function renderNavbar() {
  const user = getCurrentUser();
  if (!user) return;
  const nav = document.createElement('nav');
  nav.innerHTML = `
    <div class="logo" style="display:flex;align-items:center;gap:0.6rem;">
      <span style="display:inline-flex;align-items:center;">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:middle;">
          <circle cx="16" cy="16" r="16" fill="#38bdf8"/>
          <path d="M16 6a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm-1 4h2v6h-2v-6zm0 8h2v2h-2v-2z" fill="#fff"/>
        </svg>
      </span>
      DisasterPrep
    </div>
    <ul>
      <li><a href="index.html">Home</a></li>
      <li><a href="simulation.html">Simulation</a></li>
      <li><a href="alerts.html">Alerts</a></li>
      ${user.role === 'admin' ? '<li><a href="admin.html">Admin</a></li>' : ''}
      <li><a href="#" id="logout-link">Logout</a></li>
    </ul>
  `;
  const navDiv = document.getElementById('navbar');
  if (navDiv) navDiv.innerHTML = '';
  if (navDiv) navDiv.appendChild(nav);
  // Logout event
  const logoutLink = document.getElementById('logout-link');
  if (logoutLink) logoutLink.onclick = function(e) {
    e.preventDefault();
    logout();
  };
}

// Utility for playing sound, respects mute
function playAlertSound() {
  if (localStorage.getItem('disasterprep_muted') === 'true') return;
  try {
    const audio = new Audio('https://cdn.pixabay.com/audio/2022/07/26/audio_124bfa4c7e.mp3');
    audio.play();
  } catch {}
}

// Replace speakTip to always play TTS
function speakTip(text) {
  if ('speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utter);
  }
}

// Render navbar on all pages except login/register
if (document.getElementById('navbar')) {
  if (!getCurrentUser()) {
    window.location.href = 'login.html';
  } else {
    renderNavbar();
  }
}

// Protect admin page
if (window.location.pathname.endsWith('admin.html')) {
  const user = getCurrentUser();
  if (!user || user.role !== 'admin') {
    window.location.href = 'index.html';
  }
}

// --- Multi-Disaster Drills for Simulation Page ---
const drillData = {
  earthquake: [
    {
      step: 'The ground starts shaking. What should you do first?',
      choices: ['Run outside', 'Drop, Cover, and Hold On', 'Stand near a window'],
      answer: 1,
      feedback: [
        'Running outside during shaking is dangerous.',
        'Correct! Drop, Cover, and Hold On is safest.',
        'Windows can shatter. Stay away!'
      ]
    },
    {
      step: 'Where is the safest place to take cover?',
      choices: ['Under a sturdy desk/table', 'In an elevator', 'Near bookshelves'],
      answer: 0,
      feedback: [
        'Correct! Under a desk or table protects you from falling objects.',
        'Never use elevators during earthquakes.',
        'Bookshelves may fall over.'
      ]
    },
    {
      step: 'After the shaking stops, what should you do?',
      choices: ['Check for injuries and hazards', 'Use your phone to call friends', 'Rush outside immediately'],
      answer: 0,
      feedback: [
        'Correct! Check for injuries and hazards before moving.',
        'Save phone use for emergencies.',
        'Move carefully and watch for hazards.'
      ]
    }
  ],
  flood: [
    {
      step: 'You hear a flood warning. What should you do?',
      choices: ['Go to the basement', 'Move to higher ground', 'Go outside to watch'],
      answer: 1,
      feedback: [
        'Basements can fill with water quickly.',
        'Correct! Higher ground is safest.',
        'Never go outside during a flood.'
      ]
    },
    {
      step: 'Floodwaters are rising. What should you avoid?',
      choices: ['Walking/driving through water', 'Listening to alerts', 'Taking your emergency kit'],
      answer: 0,
      feedback: [
        'Correct! Floodwaters can be very dangerous.',
        'Always listen to alerts.',
        'Take your kit if safe.'
      ]
    },
    {
      step: 'After a flood, what is important?',
      choices: ['Return home immediately', 'Wait for official all-clear', 'Drink tap water'],
      answer: 1,
      feedback: [
        'Wait for authorities to say it is safe.',
        'Correct! Only return when told it is safe.',
        'Tap water may be unsafe after a flood.'
      ]
    }
  ],
  fire: [
    {
      step: 'You smell smoke. What should you do first?',
      choices: ['Hide under the bed', 'Check the source and alert others', 'Ignore it'],
      answer: 1,
      feedback: [
        'Never hide during a fire.',
        'Correct! Alert others and check safely.',
        'Never ignore signs of fire.'
      ]
    },
    {
      step: 'If your clothes catch fire, what should you do?',
      choices: ['Run fast', 'Stop, Drop, and Roll', 'Pour water'],
      answer: 1,
      feedback: [
        'Running can make flames worse.',
        'Correct! Stop, Drop, and Roll puts out flames.',
        'Water may not be available.'
      ]
    },
    {
      step: 'What is the safest way to exit a smoky room?',
      choices: ['Walk upright', 'Crawl low under smoke', 'Wait for rescue'],
      answer: 1,
      feedback: [
        'Smoke rises, so walking upright is dangerous.',
        'Correct! Crawl low to avoid smoke.',
        'Leave if you can do so safely.'
      ]
    }
  ],
  cyclone: [
    {
      step: 'A cyclone warning is issued. What should you do?',
      choices: ['Go outside to watch', 'Stay indoors and away from windows', 'Open all windows'],
      answer: 1,
      feedback: [
        'Never go outside during a cyclone.',
        'Correct! Stay indoors and away from windows.',
        'Keep windows closed to stay safe.'
      ]
    },
    {
      step: 'What should you prepare before a cyclone?',
      choices: ['Emergency kit and contacts', 'Nothing', 'Go swimming'],
      answer: 0,
      feedback: [
        'Correct! Prepare your kit and contacts.',
        'Always be prepared.',
        'Never swim during a cyclone.'
      ]
    },
    {
      step: 'After the cyclone passes, what should you do?',
      choices: ['Go outside immediately', 'Wait for official all-clear', 'Ignore damage'],
      answer: 1,
      feedback: [
        'Wait for authorities to say it is safe.',
        'Correct! Only go out when told it is safe.',
        'Report damage if safe.'
      ]
    }
  ],
  tsunami: [
    {
      step: 'You hear a tsunami warning. What should you do?',
      choices: ['Go to the beach', 'Move to higher ground immediately', 'Wait and see'],
      answer: 1,
      feedback: [
        'Never go to the beach during a tsunami warning.',
        'Correct! Higher ground is safest.',
        'Don’t wait—move quickly!'
      ]
    },
    {
      step: 'If you see the water recede suddenly, what does it mean?',
      choices: ['Safe to play', 'Tsunami may be coming', 'Go fishing'],
      answer: 1,
      feedback: [
        'It is not safe.',
        'Correct! A tsunami may be coming.',
        'Never go fishing during a warning.'
      ]
    },
    {
      step: 'After a tsunami, what should you do?',
      choices: ['Return to the shore', 'Wait for official all-clear', 'Ignore warnings'],
      answer: 1,
      feedback: [
        'Wait for authorities to say it is safe.',
        'Correct! Only return when told it is safe.',
        'Always follow warnings.'
      ]
    }
  ]
};

let currentDrill = null;
let drillStep = 0;
let drillScore = 0;

function showDrillStep(drillType) {
  const area = document.getElementById('drill-area');
  const stepData = drillData[drillType][drillStep];
  document.getElementById('drill-step').textContent = stepData.step;
  const choicesDiv = document.getElementById('drill-choices');
  choicesDiv.innerHTML = '';
  stepData.choices.forEach((choice, idx) => {
    const btn = document.createElement('button');
    btn.textContent = choice;
    btn.onclick = () => handleDrillChoice(drillType, idx);
    choicesDiv.appendChild(btn);
  });
  document.getElementById('drill-feedback').textContent = '';
  document.getElementById('next-drill-btn').classList.add('hidden');
}

function handleDrillChoice(drillType, idx) {
  const stepData = drillData[drillType][drillStep];
  const feedback = stepData.feedback[idx];
  document.getElementById('drill-feedback').textContent = feedback;
  if (idx === stepData.answer) drillScore++;
  document.getElementById('next-drill-btn').classList.remove('hidden');
  // Disable all buttons
  Array.from(document.getElementById('drill-choices').children).forEach(btn => btn.disabled = true);
}

function nextDrillStep(drillType) {
  drillStep++;
  if (drillStep < drillData[drillType].length) {
    showDrillStep(drillType);
  } else {
    showDrillResult(drillType);
  }
}

function showDrillResult(drillType) {
  const area = document.getElementById('drill-area');
  document.getElementById('drill-step').textContent = 'Drill Complete!';
  document.getElementById('drill-choices').innerHTML = '';
  document.getElementById('drill-feedback').textContent = `You got ${drillScore} out of ${drillData[drillType].length} correct.`;
  document.getElementById('next-drill-btn').classList.add('hidden');
  const badge = document.getElementById('drill-badge');
  badge.classList.remove('hidden');
  if (drillScore === drillData[drillType].length) {
    badge.innerHTML = `🏅 <b>Perfect!</b> You mastered the ${drillType} drill!`;
  } else {
    badge.innerHTML = `🎉 Good job! Try again for a perfect score!`;
  }
}

function startDrill(drillType) {
  currentDrill = drillType;
  drillStep = 0;
  drillScore = 0;
  document.getElementById('drill-area').classList.remove('hidden');
  document.getElementById('drill-badge').classList.add('hidden');
  showDrillStep(drillType);
}

// Attach event listeners for all drill buttons
if (window.location.pathname.endsWith('simulation.html')) {
  ['earthquake','flood','fire','cyclone','tsunami'].forEach(type => {
    const btn = document.getElementById(`start-${type}-drill`);
    if (btn) {
      btn.onclick = () => startDrill(type);
    }
  });
  const nextBtn = document.getElementById('next-drill-btn');
  if (nextBtn) {
    nextBtn.onclick = () => nextDrillStep(currentDrill);
  }
}
