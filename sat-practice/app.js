/* SAT Practice Lab — quiz engine */
(function () {
  "use strict";

  // ---------- State ----------
  const state = {
    section: "all",
    difficulty: "all",
    numQuestions: 10,
    timed: true,
    minutes: 15,
    questions: [],     // active set
    answers: [],       // selected index per question (null if unanswered)
    flags: [],         // boolean per question
    current: 0,
    timerId: null,
    secondsLeft: 0,
    finished: false,
  };

  // ---------- Helpers ----------
  const $ = (id) => document.getElementById(id);
  const screens = {
    home: $("homeScreen"),
    quiz: $("quizScreen"),
    result: $("resultScreen"),
  };

  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove("active"));
    screens[name].classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function filteredBank() {
    if (state.section === "vocab") return buildVocabPool();
    return QUESTION_BANK.filter((q) => {
      const secOk = state.section === "all" || q.section === state.section;
      const diffOk = state.difficulty === "all" || q.difficulty === state.difficulty;
      return secOk && diffOk;
    });
  }

  // Build one multiple-choice question per vocab word (random direction + distractors).
  function buildVocabPool() {
    if (typeof VOCAB_WORDS === "undefined") return [];
    return VOCAB_WORDS.map((entry, i) => makeVocabQuestion(entry, i));
  }

  function makeVocabQuestion(entry, i) {
    // direction 0: word -> definition ; direction 1: definition -> word
    const direction = Math.random() < 0.5 ? 0 : 1;
    const distractors = shuffle(VOCAB_WORDS.filter((w) => w.word !== entry.word)).slice(0, 3);

    let question, optionTexts, correctText;
    if (direction === 0) {
      question = `What does "${entry.word}" most nearly mean?`;
      correctText = entry.def;
      optionTexts = shuffle([entry.def, ...distractors.map((d) => d.def)]);
    } else {
      question = `Which word most nearly means: "${entry.def}"?`;
      correctText = entry.word;
      optionTexts = shuffle([entry.word, ...distractors.map((d) => d.word)]);
    }

    return {
      id: "v" + i,
      section: "vocab",
      domain: "Vocabulary",
      difficulty: "medium",
      question,
      options: optionTexts,
      answer: optionTexts.indexOf(correctText),
      explanation: `"${entry.word}" means: ${entry.def}.`
    };
  }

  // ---------- Setup screen wiring ----------
  function wireChips(containerId, key) {
    const container = $(containerId);
    container.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      container.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      state[key] = btn.dataset.section || btn.dataset.difficulty;
      updateBankNote();
    });
  }

  function updateBankNote() {
    const available = filteredBank().length;
    const note = $("bankNote");
    const slider = $("numQuestions");
    // Difficulty doesn't apply to vocabulary mode
    const diffField = document.getElementById("difficultyChips").closest(".field");
    if (diffField) diffField.style.display = state.section === "vocab" ? "none" : "";
    slider.max = Math.max(5, available);
    if (Number(slider.value) > available) {
      slider.value = available;
      $("numQuestionsLabel").textContent = available;
      state.numQuestions = available;
    }
    note.textContent = `${available} question${available === 1 ? "" : "s"} available with these filters.`;
  }

  function wireSetup() {
    wireChips("sectionChips", "section");
    wireChips("difficultyChips", "difficulty");

    $("numQuestions").addEventListener("input", (e) => {
      state.numQuestions = Number(e.target.value);
      $("numQuestionsLabel").textContent = e.target.value;
    });

    $("minutesPerSet").addEventListener("input", (e) => {
      state.minutes = Number(e.target.value);
      $("minutesLabel").textContent = e.target.value;
    });

    $("timerToggle").addEventListener("change", (e) => {
      state.timed = e.target.checked;
      $("timeField").style.display = state.timed ? "" : "none";
    });

    $("startBtn").addEventListener("click", startQuiz);
    updateBankNote();
  }

  // ---------- Quiz flow ----------
  function startQuiz() {
    const pool = filteredBank();
    if (pool.length === 0) {
      alert("No questions match those filters. Try widening your selection.");
      return;
    }
    const count = Math.min(state.numQuestions, pool.length);
    state.questions = shuffle(pool).slice(0, count);
    state.answers = new Array(count).fill(null);
    state.flags = new Array(count).fill(false);
    state.current = 0;
    state.finished = false;

    showScreen("quiz");
    startTimer();
    renderQuestion();
  }

  function startTimer() {
    clearInterval(state.timerId);
    const timerEl = $("timerDisplay");
    if (!state.timed) {
      timerEl.style.visibility = "hidden";
      return;
    }
    timerEl.style.visibility = "visible";
    state.secondsLeft = state.minutes * 60;
    updateTimerDisplay();
    state.timerId = setInterval(() => {
      state.secondsLeft--;
      updateTimerDisplay();
      if (state.secondsLeft <= 0) {
        clearInterval(state.timerId);
        finishQuiz(true);
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const m = Math.floor(state.secondsLeft / 60);
    const s = state.secondsLeft % 60;
    const el = $("timerDisplay");
    el.textContent = `${m}:${String(s).padStart(2, "0")}`;
    el.classList.toggle("timer-low", state.secondsLeft <= 30);
  }

  function sectionLabel(sec) {
    if (sec === "math") return "Math";
    if (sec === "vocab") return "Vocabulary";
    return "Reading & Writing";
  }

  function renderQuestion() {
    const q = state.questions[state.current];
    const total = state.questions.length;

    // progress
    const pct = ((state.current) / total) * 100;
    $("progressFill").style.width = `${pct}%`;
    $("progressText").textContent = `${state.current + 1} / ${total}`;

    // meta
    $("qSection").textContent = sectionLabel(q.section);
    $("qSection").className = "tag " + (q.section === "math" ? "tag-math" : q.section === "vocab" ? "tag-vocab" : "tag-verbal");
    $("qDifficulty").textContent = q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1);

    // passage
    const passageEl = $("passage");
    if (q.passage) {
      passageEl.textContent = q.passage;
      passageEl.classList.remove("hidden");
    } else {
      passageEl.classList.add("hidden");
    }

    $("questionText").textContent = q.question;

    // options
    const optionsEl = $("options");
    optionsEl.innerHTML = "";
    const letters = ["A", "B", "C", "D", "E", "F"];
    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "option";
      btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span class="opt-text"></span>`;
      btn.querySelector(".opt-text").textContent = opt;
      if (state.answers[state.current] === i) btn.classList.add("selected");
      btn.addEventListener("click", () => selectOption(i));
      optionsEl.appendChild(btn);
    });

    // explanation hidden on render unless already answered & checked
    $("explanationBox").classList.add("hidden");

    // nav buttons
    $("prevBtn").disabled = state.current === 0;
    $("nextBtn").textContent = state.current === total - 1 ? "Finish ✓" : "Next →";
    updateFlagBtn();
  }

  function selectOption(i) {
    state.answers[state.current] = i;
    const optionsEl = $("options");
    [...optionsEl.children].forEach((c, idx) =>
      c.classList.toggle("selected", idx === i)
    );
  }

  function checkAnswer() {
    const q = state.questions[state.current];
    const chosen = state.answers[state.current];
    if (chosen === null) {
      alert("Select an answer first.");
      return;
    }
    const optionsEl = $("options");
    [...optionsEl.children].forEach((c, idx) => {
      c.classList.remove("correct", "incorrect");
      if (idx === q.answer) c.classList.add("correct");
      else if (idx === chosen) c.classList.add("incorrect");
    });
    $("explanationText").textContent = q.explanation;
    $("explanationBox").classList.remove("hidden");
  }

  function updateFlagBtn() {
    const flagged = state.flags[state.current];
    const btn = $("flagBtn");
    btn.classList.toggle("flagged", flagged);
    btn.textContent = flagged ? "⚑ Flagged" : "⚑ Flag";
  }

  function toggleFlag() {
    state.flags[state.current] = !state.flags[state.current];
    updateFlagBtn();
  }

  function goNext() {
    if (state.current === state.questions.length - 1) {
      finishQuiz(false);
    } else {
      state.current++;
      renderQuestion();
    }
  }

  function goPrev() {
    if (state.current > 0) {
      state.current--;
      renderQuestion();
    }
  }

  // ---------- Results ----------
  function finishQuiz(timeUp) {
    clearInterval(state.timerId);
    state.finished = true;

    let correct = 0;
    state.questions.forEach((q, i) => {
      if (state.answers[i] === q.answer) correct++;
    });
    const total = state.questions.length;
    const pct = Math.round((correct / total) * 100);

    // ring
    const ring = $("scoreRing");
    ring.style.background = `conic-gradient(var(--accent) ${pct * 3.6}deg, var(--ring-track) 0deg)`;
    $("scorePercent").textContent = `${pct}%`;

    // summary
    let msg = `You answered ${correct} of ${total} correctly.`;
    if (timeUp) msg = "⏱ Time's up! " + msg;
    $("scoreSummary").textContent = msg;

    // stats by section
    const byDomain = {};
    state.questions.forEach((q, i) => {
      const key = sectionLabel(q.section);
      byDomain[key] = byDomain[key] || { correct: 0, total: 0 };
      byDomain[key].total++;
      if (state.answers[i] === q.answer) byDomain[key].correct++;
    });
    const statsEl = $("resultStats");
    statsEl.innerHTML = "";
    Object.entries(byDomain).forEach(([name, s]) => {
      const div = document.createElement("div");
      div.className = "stat";
      div.innerHTML = `<span class="stat-label"></span><span class="stat-val">${s.correct}/${s.total}</span>`;
      div.querySelector(".stat-label").textContent = name;
      statsEl.appendChild(div);
    });

    // review list
    const reviewEl = $("reviewList");
    reviewEl.innerHTML = "";
    state.questions.forEach((q, i) => {
      const chosen = state.answers[i];
      const isCorrect = chosen === q.answer;
      const item = document.createElement("div");
      item.className = "review-item " + (chosen === null ? "skipped" : isCorrect ? "right" : "wrong");
      const letters = ["A", "B", "C", "D", "E", "F"];
      const yourAns = chosen === null ? "Not answered" : `${letters[chosen]}. ${q.options[chosen]}`;
      const correctAns = `${letters[q.answer]}. ${q.options[q.answer]}`;

      const head = document.createElement("div");
      head.className = "review-head";
      head.innerHTML = `<span class="review-num">Q${i + 1}</span><span class="review-status"></span>`;
      head.querySelector(".review-status").textContent =
        chosen === null ? "Skipped" : isCorrect ? "Correct" : "Incorrect";

      const qtext = document.createElement("p");
      qtext.className = "review-q";
      qtext.textContent = q.question;

      const ya = document.createElement("p");
      ya.className = "review-line";
      ya.innerHTML = `<strong>Your answer:</strong> <span></span>`;
      ya.querySelector("span").textContent = yourAns;

      const ca = document.createElement("p");
      ca.className = "review-line";
      ca.innerHTML = `<strong>Correct answer:</strong> <span></span>`;
      ca.querySelector("span").textContent = correctAns;

      const exp = document.createElement("p");
      exp.className = "review-exp";
      exp.textContent = q.explanation;

      item.append(head, qtext, ya, ca, exp);
      reviewEl.appendChild(item);
    });

    updateStreak(pct);
    showScreen("result");
  }

  // ---------- Streak (localStorage) ----------
  function updateStreak(pct) {
    try {
      const today = new Date().toISOString().slice(0, 10);
      const data = JSON.parse(localStorage.getItem("satStreak") || "{}");
      if (data.lastDay !== today) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        data.streak = data.lastDay === yesterday ? (data.streak || 0) + 1 : 1;
        data.lastDay = today;
        localStorage.setItem("satStreak", JSON.stringify(data));
      }
      renderStreak();
    } catch (e) { /* localStorage unavailable */ }
  }

  function renderStreak() {
    try {
      const data = JSON.parse(localStorage.getItem("satStreak") || "{}");
      if (data.streak) {
        $("streakCount").textContent = data.streak;
        $("streakBadge").classList.remove("hidden");
      }
    } catch (e) { /* ignore */ }
  }

  // ---------- Theme ----------
  function wireTheme() {
    const saved = localStorage.getItem("satTheme");
    if (saved === "dark") document.body.classList.add("dark");
    $("themeToggle").textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
    $("themeToggle").addEventListener("click", () => {
      document.body.classList.toggle("dark");
      const isDark = document.body.classList.contains("dark");
      $("themeToggle").textContent = isDark ? "☀️" : "🌙";
      localStorage.setItem("satTheme", isDark ? "dark" : "light");
    });
  }

  // ---------- Wire quiz buttons ----------
  function wireQuiz() {
    $("nextBtn").addEventListener("click", goNext);
    $("prevBtn").addEventListener("click", goPrev);
    $("checkBtn").addEventListener("click", checkAnswer);
    $("flagBtn").addEventListener("click", toggleFlag);
    $("retryBtn").addEventListener("click", () => {
      state.answers = new Array(state.questions.length).fill(null);
      state.flags = new Array(state.questions.length).fill(false);
      state.current = 0;
      state.finished = false;
      showScreen("quiz");
      startTimer();
      renderQuestion();
    });
    $("homeBtn").addEventListener("click", () => {
      clearInterval(state.timerId);
      showScreen("home");
    });
  }

  // ---------- Keyboard shortcuts ----------
  function wireKeyboard() {
    document.addEventListener("keydown", (e) => {
      if (!screens.quiz.classList.contains("active")) return;
      if (["1", "2", "3", "4"].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const q = state.questions[state.current];
        if (idx < q.options.length) selectOption(idx);
      } else if (e.key === "ArrowRight") {
        goNext();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      }
    });
  }

  // ---------- Init ----------
  document.addEventListener("DOMContentLoaded", () => {
    wireSetup();
    wireQuiz();
    wireTheme();
    wireKeyboard();
    renderStreak();
  });
})();
