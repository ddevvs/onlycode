// script.js

const progressKey = "onlycode_html_progress";

let completedLessons = new Set();
let currentLessonIndex = 0;

// Elements
const lessonsListEl = document.getElementById("lessons-list");
const lessonContainerEl = document.getElementById("lesson-container");
const progressTextEl = document.getElementById("progress-text");
const progressBarFillEl = document.getElementById("progress-bar-fill");
const resetProgressBtn = document.getElementById("reset-progress-btn");

const prevLessonBtn = document.getElementById("prev-lesson-btn");
const nextLessonBtn = document.getElementById("next-lesson-btn");
const markCompleteBtn = document.getElementById("mark-complete-btn");

const navHome = document.getElementById("nav-home");
const navCertificate = document.getElementById("nav-certificate");
const courseView = document.getElementById("course-view");
const certificateView = document.getElementById("certificate-view");

const certificateStatusEl = document.getElementById("certificate-status");
const studentNameInput = document.getElementById("student-name");
const generateCertificateBtn = document.getElementById("generate-certificate-btn");
const certificatePrintArea = document.getElementById("certificate-print-area");
const certStudentNameEl = document.getElementById("cert-student-name");
const certDateEl = document.getElementById("cert-date");
const yearEl = document.getElementById("year");

// Init year in footer
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Load progress from localStorage
function loadProgress() {
  const saved = localStorage.getItem(progressKey);
  if (saved) {
    try {
      const arr = JSON.parse(saved);
      completedLessons = new Set(arr);
    } catch (e) {
      completedLessons = new Set();
    }
  }
}

function saveProgress() {
  localStorage.setItem(progressKey, JSON.stringify(Array.from(completedLessons)));
}

// Populate lesson list
function renderLessonList() {
  lessonsListEl.innerHTML = "";
  LESSONS.forEach((lesson, index) => {
    const li = document.createElement("li");
    const link = document.createElement("button");
    link.className = "lesson-link";
    link.dataset.index = index;
    link.innerHTML = `
      <span>${lesson.id}. ${lesson.title}</span>
      <span class="status">${completedLessons.has(lesson.id) ? "✅" : ""}</span>
    `;
    link.addEventListener("click", () => {
      goToLesson(index);
    });
    li.appendChild(link);
    lessonsListEl.appendChild(li);
  });
  highlightActiveLesson();
}

// Show lesson in main area
function renderLesson() {
  const lesson = LESSONS[currentLessonIndex];
  if (!lesson) return;
  lessonContainerEl.innerHTML = lesson.content;
  highlightActiveLesson();
  updateMarkCompleteButton();
}

// Highlight active lesson in sidebar
function highlightActiveLesson() {
  const links = lessonsListEl.querySelectorAll(".lesson-link");
  links.forEach((link) => link.classList.remove("active"));
  const active = lessonsListEl.querySelector(`.lesson-link[data-index="${currentLessonIndex}"]`);
  if (active) active.classList.add("active");
}

// Update progress text + bar
function updateProgressUI() {
  const total = LESSONS.length;
  const done = completedLessons.size;
  progressTextEl.textContent = `${done} / ${total} lessons completed`;
  const percent = total > 0 ? (done / total) * 100 : 0;
  progressBarFillEl.style.width = `${percent}%`;

  const allDone = done === total;
  if (allDone) {
    certificateStatusEl.textContent = "All lessons completed! You can now generate your certificate.";
    certificateStatusEl.classList.remove("warning");
    generateCertificateBtn.disabled = false;
  } else {
    certificateStatusEl.textContent =
      "You must complete all lessons before generating a certificate.";
    certificateStatusEl.classList.add("warning");
    generateCertificateBtn.disabled = true;
  }
}

// Mark current lesson complete
function markCurrentLessonComplete() {
  const lesson = LESSONS[currentLessonIndex];
  if (!lesson) return;
  completedLessons.add(lesson.id);
  saveProgress();
  renderLessonList();
  updateProgressUI();
  updateMarkCompleteButton();
}

// Update button text/icon
function updateMarkCompleteButton() {
  const lesson = LESSONS[currentLessonIndex];
  if (!lesson) return;
  const isDone = completedLessons.has(lesson.id);
  markCompleteBtn.textContent = isDone ? "Completed ✅" : "Mark as complete ✅";
  markCompleteBtn.disabled = isDone;
}

// Navigation functions
function goToLesson(index) {
  if (index < 0 || index >= LESSONS.length) return;
  currentLessonIndex = index;
  renderLesson();
}

function goToNextLesson() {
  if (currentLessonIndex < LESSONS.length - 1) {
    goToLesson(currentLessonIndex + 1);
  }
}

function goToPrevLesson() {
  if (currentLessonIndex > 0) {
    goToLesson(currentLessonIndex - 1);
  }
}

// Event listeners
prevLessonBtn.addEventListener("click", goToPrevLesson);
nextLessonBtn.addEventListener("click", goToNextLesson);
markCompleteBtn.addEventListener("click", markCurrentLessonComplete);

resetProgressBtn.addEventListener("click", () => {
  if (confirm("Reset all progress?")) {
    completedLessons.clear();
    saveProgress();
    renderLessonList();
    updateProgressUI();
    updateMarkCompleteButton();
  }
});

// Nav between course and certificate view
navHome.addEventListener("click", (e) => {
  e.preventDefault();
  navHome.classList.add("active");
  navCertificate.classList.remove("active");
  courseView.classList.remove("hidden");
  certificateView.classList.add("hidden");
});

navCertificate.addEventListener("click", (e) => {
  e.preventDefault();
  navHome.classList.remove("active");
  navCertificate.classList.add("active");
  courseView.classList.add("hidden");
  certificateView.classList.remove("hidden");
});

// Certificate generation
generateCertificateBtn.addEventListener("click", () => {
  const name = studentNameInput.value.trim();
  if (!name) {
    alert("Please enter your name.");
    return;
  }
  certStudentNameEl.textContent = name;
  const date = new Date();
  certDateEl.textContent = `Date: ${date.toLocaleDateString()}`;
  certificatePrintArea.classList.remove("hidden");

  // Print dialog
  window.print();
});

// Init
function init() {
  loadProgress();
  renderLessonList();
  renderLesson();
  updateProgressUI();
}

init();
