/* PravaTest AI — Main JS */

// Theme
function initTheme() {
  const saved = localStorage.getItem('pravetest_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('pravetest_theme', next);
  updateThemeIcon(next);
}

function updateThemeIcon(theme) {
  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
    btn.title = theme === 'dark' ? 'Light mode' : 'Dark mode';
  }
}

// Mobile menu
function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('mobileNav');
  if (!btn || !nav) return;
  
  btn.addEventListener('click', () => {
    nav.classList.toggle('open');
    btn.innerHTML = nav.classList.contains('open') ? '✕' : '☰';
  });
  
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.innerHTML = '☰';
    });
  });
}

// FAQ accordion
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

// Active nav link
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// Progress helpers (localStorage)
function getProgress() {
  try {
    return JSON.parse(localStorage.getItem('pravetest_progress') || '{}');
  } catch {
    return {};
  }
}

function saveProgress(data) {
  localStorage.setItem('pravetest_progress', JSON.stringify(data));
}

function markLessonComplete(lessonId) {
  const p = getProgress();
  if (!p.lessons) p.lessons = {};
  p.lessons[lessonId] = true;
  saveProgress(p);
}

function isLessonComplete(lessonId) {
  const p = getProgress();
  return p.lessons && p.lessons[lessonId];
}

function getWrongQuestions() {
  const p = getProgress();
  return p.wrongQuestions || [];
}

function addWrongQuestion(qId) {
  const p = getProgress();
  if (!p.wrongQuestions) p.wrongQuestions = [];
  if (!p.wrongQuestions.includes(qId)) {
    p.wrongQuestions.push(qId);
    saveProgress(p);
  }
}

function removeWrongQuestion(qId) {
  const p = getProgress();
  if (p.wrongQuestions) {
    p.wrongQuestions = p.wrongQuestions.filter(id => id !== qId);
    saveProgress(p);
  }
}

function saveTestResult(score, total) {
  const p = getProgress();
  if (!p.tests) p.tests = [];
  p.tests.push({ score, total, date: new Date().toISOString() });
  saveProgress(p);
}

function getStats() {
  const p = getProgress();
  const tests = p.tests || [];
  const totalTests = tests.length;
  const avgScore = totalTests ? Math.round(tests.reduce((s, t) => s + (t.score / t.total * 100), 0) / totalTests) : 0;
  return { totalTests, avgScore };
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initFAQ();
  setActiveNav();
  
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
});
