/* GenAI FDE Drills — active-recall engine.
   Depends on CARDS (data.js). Vanilla JS, no build step.

   Two card types:
     mcq    — choices + correct index. Pick one; locked feedback.
     recall — prompt → "Reveal" → model answer → self-grade (Missed/Shaky/Got it).

   Progress (per-card status + aggregate stats) persists in localStorage.
   Missed/Shaky cards are prioritized and resurface within the session. */

(function () {
  "use strict";

  var STORAGE_KEY = "fdedrills.progress.v1";

  var DOMAIN_LABEL = { genai: "GenAI", coding: "Coding" };

  // Topic display labels + the order they appear as chips.
  var TOPIC_LABEL = {
    fundamentals: "LLM Basics",
    prompting: "Prompting",
    rag: "RAG",
    agents: "Agents",
    training: "Train/Serve",
    eval: "Eval & Safety",
    python: "Python",
    patterns: "DSA Patterns",
    method: "Method"
  };
  var TOPIC_ORDER = ["fundamentals", "prompting", "rag", "agents", "training", "eval", "python", "patterns", "method"];

  // ---- DOM refs ----
  var el = {
    scoreNum: byId("scoreNum"),
    accuracyNum: byId("accuracyNum"),
    streakNum: byId("streakNum"),
    progressNum: byId("progressNum"),
    domainFilters: byId("domainFilters"),
    topicFilters: byId("topicFilters"),
    quizView: byId("quizView"),
    summaryView: byId("summaryView"),
    topicChip: byId("topicChip"),
    modeChip: byId("modeChip"),
    prompt: byId("prompt"),
    answerArea: byId("answerArea"),
    feedback: byId("feedback"),
    feedbackHeadline: byId("feedbackHeadline"),
    explanation: byId("explanation"),
    actions: byId("actions"),
    nextBtn: byId("nextBtn"),
    summaryScore: byId("summaryScore"),
    summaryBreakdown: byId("summaryBreakdown"),
    restartBtn: byId("restartBtn"),
    resetBtn: byId("resetBtn")
  };

  function byId(id) { return document.getElementById(id); }

  // ---- Persistent state ----
  // store.cards[id] = { status: "new"|"missed"|"shaky"|"good", seen, right }
  var store = loadStore();

  // ---- Session state ----
  var domainFilter = "all";
  var topicFilter = "all";
  var queue = [];        // remaining card objects for this session
  var current = null;
  var session = { answered: 0, right: 0, total: 0, byGrade: { missed: 0, shaky: 0, good: 0 } };

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.cards) return parsed;
      }
    } catch (e) { /* ignore */ }
    return { cards: {}, totalRight: 0, totalAnswered: 0 };
  }
  function saveStore() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (e) { /* ignore */ }
  }
  // Creating getter — use only when about to record a result.
  function cardState(id) {
    if (!store.cards[id]) store.cards[id] = { status: "new", seen: 0, right: 0 };
    return store.cards[id];
  }
  // Non-creating status reader — use for queue building / streak so we don't
  // persist a "new" entry for every card just by looking at it.
  function statusOf(id) {
    return store.cards[id] ? store.cards[id].status : "new";
  }

  // ---- Filtering ----
  function filtered() {
    return CARDS.filter(function (c) {
      if (domainFilter !== "all" && c.domain !== domainFilter) return false;
      if (topicFilter !== "all" && c.topic !== topicFilter) return false;
      return true;
    });
  }

  // Build the session queue: prioritize cards the user is weak on so they
  // resurface, then unseen, then mastered. Shuffle within each bucket.
  function buildQueue() {
    var bucket = { missed: [], shaky: [], new: [], good: [] };
    filtered().forEach(function (c) {
      var st = statusOf(c.id);
      (bucket[st] || bucket.new).push(c);
    });
    Object.keys(bucket).forEach(function (k) { shuffle(bucket[k]); });
    queue = bucket.missed.concat(bucket.shaky, bucket.new, bucket.good);
    session = { answered: 0, right: 0, total: queue.length, byGrade: { missed: 0, shaky: 0, good: 0 } };
  }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Re-insert a card later in the queue so a weak answer comes back this session.
  function requeue(card, gap) {
    var pos = Math.min(queue.length, gap);
    queue.splice(pos, 0, card);
  }

  // ---- Rendering ----

  // Escape HTML, then render `code` spans and \n as <br>. Safe against injection
  // even though content is first-party.
  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function renderText(s) {
    var out = escapeHtml(s).replace(/`([^`]+)`/g, "<code>$1</code>");
    return out.replace(/\n/g, "<br>");
  }
  // For reveal answers: turn lines starting with "- " or "•" into a <ul>.
  function renderRich(s) {
    var lines = String(s).split("\n");
    var html = "";
    var inList = false;
    lines.forEach(function (line) {
      var m = line.match(/^\s*(?:-|•|\*)\s+(.*)$/);
      if (m) {
        if (!inList) { html += "<ul>"; inList = true; }
        html += "<li>" + inlineMd(m[1]) + "</li>";
      } else {
        if (inList) { html += "</ul>"; inList = false; }
        if (line.trim() !== "") html += "<div>" + inlineMd(line) + "</div>";
      }
    });
    if (inList) html += "</ul>";
    return html;
  }
  function inlineMd(s) {
    return escapeHtml(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }

  function renderCard(card) {
    current = card;
    el.quizView.hidden = false;
    el.summaryView.hidden = true;
    el.feedback.hidden = true;
    el.actions.hidden = true;
    el.answerArea.innerHTML = "";

    el.topicChip.textContent = (DOMAIN_LABEL[card.domain] || card.domain) + " · " + (TOPIC_LABEL[card.topic] || card.topic);
    el.modeChip.textContent = card.type === "mcq" ? "choose" : "recall · say it";
    el.modeChip.className = "mode-chip" + (card.type === "recall" ? " recall" : "");
    el.prompt.innerHTML = renderText(card.prompt);

    if (card.type === "mcq") renderMcq(card);
    else renderRecall(card);

    updateStats();
  }

  function renderMcq(card) {
    var wrap = document.createElement("div");
    wrap.className = "choices";
    // Present choices in a shuffled order so the correct slot isn't predictable;
    // each button carries its original index in card.choices via dataset.
    var order = shuffle(card.choices.map(function (_, i) { return i; }));
    order.forEach(function (idx) {
      var btn = document.createElement("button");
      btn.className = "choice";
      btn.dataset.idx = String(idx);
      btn.innerHTML = renderText(card.choices[idx]);
      btn.addEventListener("click", function () { answerMcq(card, idx, wrap); });
      wrap.appendChild(btn);
    });
    el.answerArea.appendChild(wrap);
  }

  function answerMcq(card, picked, wrap) {
    var correct = picked === card.correct;
    wrap.querySelectorAll(".choice").forEach(function (b) {
      b.disabled = true;
      var idx = Number(b.dataset.idx);
      if (idx === card.correct) b.classList.add("correct");
      else if (idx === picked) b.classList.add("wrong");
    });
    recordGrade(card, correct ? "good" : "missed");
    showFeedback(correct, card.explanation || (correct ? "Correct." : "Review this one."));
  }

  function renderRecall(card) {
    var hint = document.createElement("p");
    hint.className = "recall-hint";
    hint.textContent = "Answer out loud, then reveal and grade yourself honestly.";
    el.answerArea.appendChild(hint);

    var btn = document.createElement("button");
    btn.className = "reveal-btn";
    btn.textContent = "Reveal model answer";
    btn.addEventListener("click", function () { revealRecall(card); });
    el.answerArea.appendChild(btn);
  }

  function revealRecall(card) {
    el.answerArea.innerHTML = "";

    var panel = document.createElement("div");
    panel.className = "reveal-panel";
    panel.innerHTML = '<p class="reveal-label">Model answer</p><div class="reveal">' + renderRich(card.reveal) + "</div>";
    el.answerArea.appendChild(panel);

    if (card.explanation) {
      var extra = document.createElement("p");
      extra.className = "explanation";
      extra.style.marginTop = "12px";
      extra.innerHTML = renderText(card.explanation);
      el.answerArea.appendChild(extra);
    }

    var gradePrompt = document.createElement("p");
    gradePrompt.className = "grade-prompt";
    gradePrompt.textContent = "How did you do?";
    el.answerArea.appendChild(gradePrompt);

    var row = document.createElement("div");
    row.className = "grade-row";
    [
      { g: "missed", label: "Missed", cls: "grade-missed" },
      { g: "shaky", label: "Shaky", cls: "grade-shaky" },
      { g: "good", label: "Got it", cls: "grade-good" }
    ].forEach(function (o) {
      var b = document.createElement("button");
      b.className = "grade-btn " + o.cls;
      b.textContent = o.label;
      b.addEventListener("click", function () {
        recordGrade(card, o.g);
        nextCard();
      });
      row.appendChild(b);
    });
    el.answerArea.appendChild(row);
  }

  // ---- Grading & stats ----
  function recordGrade(card, grade) {
    var st = cardState(card.id);
    st.seen += 1;
    st.status = grade;            // "good" | "shaky" | "missed"
    var right = grade === "good";
    if (right) st.right += 1;

    store.totalAnswered += 1;
    if (right) store.totalRight += 1;
    saveStore();

    session.answered += 1;
    if (right) session.right += 1;
    session.byGrade[grade] += 1;

    // Resurface weak cards within this session.
    if (grade === "missed") requeue(card, 4);
    else if (grade === "shaky") requeue(card, 8);

    if (card.type === "mcq") {
      // MCQ shows feedback + a Next button rather than auto-advancing.
      el.actions.hidden = false;
    }
    updateStats();
  }

  function showFeedback(good, text) {
    el.feedback.hidden = false;
    el.feedback.className = "feedback " + (good ? "good" : "bad");
    el.feedbackHeadline.textContent = good ? "Correct ✓" : "Not quite ✗";
    el.explanation.innerHTML = renderText(text);
  }

  function updateStats() {
    el.scoreNum.textContent = session.right;
    var acc = session.answered ? Math.round((session.right / session.answered) * 100) + "%" : "—";
    el.accuracyNum.textContent = acc;
    el.streakNum.textContent = streak;
    el.progressNum.textContent = session.answered + "/" + session.total;
  }

  var streak = 0;

  function nextCard() {
    // Recompute streak from the last grade recorded.
    if (current) {
      // streak counts consecutive "got it"; reset otherwise.
      if (statusOf(current.id) === "good") streak += 1; else streak = 0;
    }
    if (queue.length === 0) { renderSummary(); return; }
    var card = queue.shift();
    renderCard(card);
  }

  function renderSummary() {
    current = null;
    el.quizView.hidden = true;
    el.summaryView.hidden = false;
    var acc = session.answered ? Math.round((session.right / session.answered) * 100) : 0;
    el.summaryScore.textContent = session.right + " / " + session.answered + " got it (" + acc + "%)";
    el.summaryBreakdown.textContent =
      "Got it " + session.byGrade.good +
      " · Shaky " + session.byGrade.shaky +
      " · Missed " + session.byGrade.missed;
    updateStats();
  }

  // ---- Filter UI ----
  function buildTopicChips() {
    var pool = CARDS.filter(function (c) { return domainFilter === "all" || c.domain === domainFilter; });
    var counts = {};
    pool.forEach(function (c) { counts[c.topic] = (counts[c.topic] || 0) + 1; });

    el.topicFilters.innerHTML = "";
    var allChip = makeChip("all", "All topics", pool.length);
    el.topicFilters.appendChild(allChip);
    TOPIC_ORDER.forEach(function (t) {
      if (counts[t]) el.topicFilters.appendChild(makeChip(t, TOPIC_LABEL[t] || t, counts[t]));
    });
    highlightTopicChips();
  }

  function makeChip(topic, label, count) {
    var b = document.createElement("button");
    b.className = "chip";
    b.dataset.topic = topic;
    b.innerHTML = escapeHtml(label) + '<span class="chip-count">' + count + "</span>";
    b.addEventListener("click", function () {
      topicFilter = topic;
      highlightTopicChips();
      startSession();
    });
    return b;
  }

  function highlightTopicChips() {
    var chips = el.topicFilters.querySelectorAll(".chip");
    chips.forEach(function (c) {
      c.classList.toggle("is-active", c.dataset.topic === topicFilter);
    });
  }

  function wireDomainFilters() {
    el.domainFilters.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        domainFilter = btn.dataset.domain;
        topicFilter = "all";
        el.domainFilters.querySelectorAll(".filter-btn").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        buildTopicChips();
        startSession();
      });
    });
  }

  // ---- Session control ----
  function startSession() {
    streak = 0;
    buildQueue();
    if (queue.length === 0) {
      el.quizView.hidden = true;
      el.summaryView.hidden = false;
      el.summaryScore.textContent = "No cards in this filter.";
      el.summaryBreakdown.textContent = "";
      return;
    }
    nextCard();
  }

  // ---- Buttons ----
  el.nextBtn.addEventListener("click", nextCard);
  el.restartBtn.addEventListener("click", startSession);
  el.resetBtn.addEventListener("click", function () {
    if (!confirm("Reset all progress (per-card status and totals)?")) return;
    store = { cards: {}, totalRight: 0, totalAnswered: 0 };
    saveStore();
    startSession();
  });

  // ---- Boot ----
  wireDomainFilters();
  buildTopicChips();
  startSession();
})();
