/* SchoolConnect360° — 60-Day Roadmap. Vanilla JS, no deps.
   All DOM lookups are scoped to #sc-roadmap so it can live inside the site.
   Edit content in the DATA section only. */
(function () {
  const root = document.getElementById("sc-roadmap");
  if (!root) return;
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const STORE = "sc360-roadmap-v1";
  const store = (() => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } })();
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(store)); } catch {} };

  /* ================= DATA ================= */
  const PHASES = [
    { name: "Learn", from: 1, to: 20, c: "#0284c7", short: "Study every chapter once" },
    { name: "Practice", from: 21, to: 40, c: "#7c3aed", short: "Solve past papers, fix mistakes" },
    { name: "Revise", from: 41, to: 55, c: "#d97706", short: "Revise notes, write full mocks" },
    { name: "Calm", from: 56, to: 60, c: "#059669", short: "Light revision, rest well" },
  ];
  const phaseOf = (d) => PHASES.find((p) => d >= p.from && d <= p.to) || PHASES[3];
  const TEST_DAYS = new Set([7, 14, 18, 19, 20, 24, 27, 28, 30, 33, 35, 36, 39, 42, 45, 48, 51, 54, 57, 59]);

  const TIERS = {
    phy: [["Dual Nature", "Atoms", "Nuclei", "Semiconductors"], ["Electric Charges & Fields", "Potential & Capacitance", "Current Electricity", "Moving Charges"], ["EMI", "AC", "Ray Optics", "Wave Optics", "Magnetism & Matter", "EM Waves"]],
    chem: [["Electrochemistry|9", "Aldehydes & Ketones|8"], ["Solutions|7", "Chemical Kinetics|7", "Coordination Compounds|7", "Biomolecules|7", "d & f Block|7"], ["Haloalkanes|6", "Alcohols & Phenols|6", "Amines|6"]],
    math: [["Continuity & Differentiability", "Application of Derivatives", "Integrals", "Application of Integrals", "Differential Equations"], ["Vector Algebra", "Three Dimensional Geometry", "Matrices", "Determinants"], ["Probability", "Relations & Functions", "Inverse Trigonometric Functions", "Linear Programming"]],
    acc: [["Partnership: Basic Concepts", "Admission of a Partner", "Retirement & Death of a Partner", "Dissolution of a Firm"], ["Accounting for Share Capital", "Issue & Redemption of Debentures", "Cash Flow Statement", "Accounting Ratios"], ["Financial Statements of a Company", "Comparative & Common-size Statements"]],
    eco: [["Determination of Income & Employment", "National Income", "Employment", "Rural Development", "Human Capital Formation"], ["Environment & Sustainable Development", "Indian Economy 1950–90", "Reforms since 1991 (LPG)", "India & Its Neighbours"], ["Money & Banking", "Government Budget", "Balance of Payments"]],
    bst: [["Marketing", "Financial Management", "Financial Markets", "Organising"], ["Planning", "Staffing", "Directing", "Controlling"], ["Principles of Management", "Nature & Significance of Management", "Business Environment", "Consumer Protection"]],
    his: [["Bricks, Beads & Bones (Harappa)", "Thinkers, Beliefs & Buildings", "Mahatma Gandhi & the Nationalist Movement", "Framing the Constitution"], ["Kinship, Caste & Class", "Bhakti–Sufi Traditions", "Rebels & the Raj (1857)", "Through the Eyes of Travellers"], ["Kings, Farmers & Towns", "An Imperial Capital: Vijayanagara", "Peasants, Zamindars & the State", "Colonialism & the Countryside"]],
    pol: [["Challenges of Nation-Building", "The Crisis of Democratic Order", "Regional Aspirations", "The End of Bipolarity", "Contemporary South Asia"], ["Era of One-Party Dominance", "Congress System: Challenges & Restoration", "India's External Relations", "Recent Developments in Indian Politics", "Contemporary Centres of Power"], ["Politics of Planned Development", "International Organisations", "Security in the Contemporary World", "Environment & Natural Resources", "Globalisation"]],
    geo: [["Primary Activities", "Secondary Activities", "Tertiary & Quaternary Activities", "Land Resources & Agriculture", "Mineral & Energy Resources", "Water Resources"], ["The World Population", "Population of India", "Human Settlements", "Transport & Communication (both books)", "International Trade (both books)"], ["Human Geography: Nature & Scope", "Human Development", "Planning & Sustainable Development", "Geographical Perspective on Selected Issues"]],
    bio: [["Principles of Inheritance", "Molecular Basis of Inheritance", "Sexual Reproduction in Plants", "Human Reproduction"], ["Human Health & Disease", "Biotechnology: Principles & Processes", "Biotechnology: Applications", "Reproductive Health"], ["Microbes in Human Welfare", "Organisms & Populations", "Ecosystem", "Biodiversity", "Evolution"]],
  };
  const TIER_META = [["Study first", "Most marks", "#7c3aed"], ["Study next", "High marks", "#0284c7"], ["Study last", "Quick wins", "#0d9488"]];
  const TIER_NOTE = {
    phy: "<b>Tip:</b> EMI, AC and Ray Optics build on each other. Study them back to back.",
    chem: "Marks = approximate weightage in the board paper.",
    bio: "",
    math: "",
    acc: "Took Computerised Accounting instead of Analysis? Skip Cash Flow, Accounting Ratios and the last group.",
    eco: "",
    bst: "",
    his: "<b>Tip:</b> Map work is part of the paper. Practise the CBSE map list once a week.",
    pol: "",
    geo: "<b>Tip:</b> Map work is part of the paper. Practise the CBSE map list once a week.",
  };
  const STREAMS = [
    ["Science", [["phy", "Physics"], ["chem", "Chemistry"], ["math", "Maths"], ["bio", "Biology"]]],
    ["Commerce", [["acc", "Accountancy"], ["eco", "Economics"], ["bst", "Business Studies"]]],
    ["Humanities", [["his", "History"], ["pol", "Political Science"], ["geo", "Geography"]]],
  ];

  // Times in hours from midnight. Blocks have n (1-5); everything else is a gap.
  const DAY = { from: 8, to: 22.5 };
  const SCHEDULE = [
    { n: 1, a: 8, b: 10, name: "Weakest main subject", what: "Learn a new chapter and write notes", c: "#0284c7" },
    { a: 10, b: 10.5 },
    { n: 2, a: 10.5, b: 12.5, name: "Second main subject", what: "New chapter, or its questions and PYQs", c: "#7c3aed" },
    { a: 12.5, b: 14 },
    { n: 3, a: 14, b: 15.5, name: "Optional subject", what: "Every other day. Other days: extra PYQs", c: "#ea580c" },
    { a: 15.5, b: 16 },
    { n: 4, a: 16, b: 17, name: "Revise yesterday", what: "Notes, formulas and diagrams from yesterday", c: "#059669" },
    { a: 17, b: 19 },
    { n: 5, a: 19, b: 19.75, name: "Write answers", what: "5–8 board answers, written by hand", c: "#c59b27" },
    { a: 19.75, b: 22.5 },
  ];

  // Roadmap. type "gate" = start of a phase. Everything else is a day stop.
  const STOPS = [
    { type: "gate", phase: 0, day: 1,
      goal: "Goal: study every chapter of the syllabus at least once.",
      about: "In these 20 days you go through all your Red and Yellow chapters, about 2 chapters a day, spread across your subjects. Start with your weakest main subject.",
      every: [
        "Learn new chapters in Blocks 1 and 2 using the Red and Yellow methods above.",
        "Write 1–2 pages of short notes and a formula sheet for every chapter, while you learn it.",
        "Clear every doubt on the same day. Ask a teacher or friend, or look it up. Doubts left for later pile up.",
        "Study your optional subject every other day and finish its full syllabus in this phase.",
      ],
      done: ["Every Red and Yellow chapter studied once", "Short notes and formula sheet ready for each chapter", "Optional subject syllabus fully finished"] },

    { day: 7, when: "Day 7 · Sunday", title: "Your first weekly test",
      text: "Today you don't learn anything new. Instead, you test yourself on the chapters you studied this week.",
      steps: [
        "For each subject, collect questions from this week's chapters (PYQs or your book's exercises) and solve them with a timer running.",
        "Check your answers honestly. For every wrong answer, note the correct method.",
        "Finish any chapter you had planned this week but didn't complete (your backlog).",
      ],
      why: "It shows you what you actually remember, not what you think you remember." },

    { day: 14, when: "Day 14 · Sunday", title: "Second weekly test",
      text: "Same as Day 7: a timed test on this week's chapters, then clear your backlog.",
      steps: [
        "Any chapter where you scored badly is still Red. Put it first in Block 1 on Monday.",
        "Check how many chapters are left. You should be roughly two-thirds through the syllabus by now.",
      ] },

    { day: 18, label: "18–20", when: "Day 18, 19 and 20", title: "Test week: did it stick?",
      text: "Before moving to past papers, check that you still remember the chapters from Week 1, not just the recent ones.",
      steps: [
        "Take one test per subject that mixes questions from several chapters together, not one chapter at a time.",
        "Any chapter you've clearly forgotten: mark it Yellow and revise it from your short notes.",
      ],
      why: "The board paper mixes all chapters, so you need to remember all of them at once." },

    { type: "gate", phase: 1, day: 21,
      goal: "Goal: get used to real board questions and find your weak spots.",
      about: "All chapters are covered now, so you stop learning new topics. Instead, you solve actual questions from past board exams. This is where you find out what you keep getting wrong.",
      every: [
        "Solve PYQs chapter by chapter in Blocks 1 and 2. Aim to cover the last 10 years for each main subject.",
        "Start an Error Notebook. Every question you get wrong goes in it: the question, your mistake, and the correct solution.",
        "Practise diagrams, maps and derivations by drawing or writing them from memory, without looking.",
        "Prepare for your school practicals and viva alongside. This also counts as your first round of revision.",
        "Every 2–3 days, write a full 3-hour sample paper in the morning (see Day 24).",
      ],
      done: ["Last 10 years of PYQs solved for every main subject", "Error Notebook started and read through every Sunday", "Practicals and viva prepared"] },

    { day: 24, when: "Day 24", title: "Your first full sample paper",
      text: "A sample paper is a complete practice board exam: same format, same 3 hours. From today you'll write one every 2–3 days.",
      steps: [
        "Write it in the morning, soon after you wake up. Your real exam is in the morning, so practise at that time.",
        "Sit at a table, put your phone in another room, and don't stop to check answers midway.",
        "When the 3 hours are up, check it with the marking scheme and write down your score.",
        "Copy every mistake into your Error Notebook.",
      ],
      why: "Your first score will probably feel low. That's normal. What matters is that each paper is better than the last." },

    { day: 28, when: "Day 28 · Sunday", title: "Test on everything so far",
      text: "From now on, Sunday tests mix chapters from the whole syllabus, not just one week.",
      steps: [
        "Take a timed test with questions from all your chapters.",
        "Afterwards, read your Error Notebook from start to end.",
      ] },

    { day: 35, when: "Day 35 · Sunday", title: "Another full-syllabus test",
      text: "Same as Day 28. Compare your score with last Sunday's.",
      steps: [
        "Same mistake showing up again? Revise that topic from your short notes today.",
      ] },

    { day: 40, when: "Day 40", title: "Past papers finished",
      text: "By today you should have solved 10 years of board papers for each main subject. You now know which questions the board likes to ask.",
      steps: ["If some years are still left, finish them in the next 2–3 days while starting Phase 3."] },

    { type: "gate", phase: 2, day: 41,
      goal: "Goal: revise the whole syllabus and practise full exams.",
      about: "Close your textbooks. From now on you revise only from your own short notes and formula sheets, which is much faster. The rest of your time goes into full mock papers.",
      every: [
        "Revise 2 full subjects every 3 days, using only your short notes and formula sheets.",
        "Re-solve every question in your Error Notebook until you can get each one right without help.",
        "Practise the 3-mark and 5-mark questions that come up most often in PYQs.",
        "Write full mock papers in the morning, at the same time as the real exam (usually 10:30 am – 1:30 pm).",
      ],
      done: ["At least 3 full mock papers written and scored for every main subject", "Every Error Notebook question solved correctly", "Common 3- and 5-mark questions practised"] },

    { day: 48, when: "Day 48", title: "Halfway check",
      text: "Count how many full mock papers you've written for each main subject. The target is 3 each by Day 55.",
      steps: [
        "On track? Keep going as planned.",
        "Behind in a subject? Tomorrow morning, write a full paper of that subject instead of doing Block 2.",
      ] },

    { day: 55, when: "Day 55", title: "Last day of full preparation",
      text: "Check that you've written and scored at least 3 full papers for every main subject. From tomorrow there's no new learning, only light revision.",
      why: "If you've followed the plan, you've now studied every chapter, solved 10 years of papers and written 9+ full mocks." },

    { type: "gate", phase: 3, day: 56,
      goal: "Goal: stay fresh and confident. Do not start anything new.",
      about: "Learning a new topic now only causes panic. Your job is to keep what you already know sharp and walk into the exam rested.",
      every: [
        "Lightly read through your formula sheets, reaction charts, diagrams and Error Notebook.",
        "Take short timed tests on the chapters that carry the most marks. If you find something you've forgotten, fix it quickly from your short notes.",
        "Sleep 7–8 hours, eat light meals and go for a 20-minute walk every day.",
      ],
      done: ["You go into the exam rested, not exhausted"] },

    { type: "gate", finish: true, phase: 3, day: 60,
      goal: "You're ready.",
      about: "Keep your admit card, pens and water bottle ready the night before. Sleep early. You've done 60 days of real work. Trust it." },
  ];

  /* ================= GLANCE STRIP ================= */
  $("#scr-strip").innerHTML = Array.from({ length: 60 }, (_, i) => {
    const d = i + 1, p = phaseOf(d), t = TEST_DAYS.has(d);
    return `<button class="scr-cell${t ? " is-test" : ""}" style="--c:${p.c};--i:${i}" data-day="${d}" aria-label="Day ${d}, ${p.name} phase${t ? ", test day" : ""}"><span class="tip">Day ${d} · ${p.name}${t ? " · test" : ""}</span></button>`;
  }).join("");
  $("#scr-phases").innerHTML = PHASES.map((p, i) =>
    `<button class="scr-phase" style="--c:${p.c};--pi:${i}" data-phase="${i}"><b>${i + 1}. ${p.name}</b><span>Day ${p.from}–${p.to}</span><em>${p.short}</em></button>`).join("");

  /* ================= TIERS ================= */
  function renderTiers(sub) {
    let n = 0;
    $("#scr-tiers").innerHTML = TIERS[sub].map((list, t) => {
      const [name, desc, c] = TIER_META[t];
      return `<div class="scr-tier" style="--c:${c}"><div class="scr-tier__head"><span>${desc}</span><b>${name}</b></div><ol>${list.map((raw) => {
        const [ch, m] = raw.split("|"); n++;
        return `<li><i>${n}</i><span>${ch}</span>${m ? `<em>${m} marks</em>` : ""}</li>`;
      }).join("")}</ol></div>`;
    }).join("");
    $("#scr-tiernote").innerHTML = TIER_NOTE[sub];
  }
  let stream = 0, subject = "phy";
  function renderPicker() {
    $("#scr-streams").innerHTML = STREAMS.map(([name], i) =>
      `<button class="scr-stream${i === stream ? " is-active" : ""}" role="tab" aria-selected="${i === stream}" data-i="${i}">${name}</button>`).join("");
    $("#scr-subjects").innerHTML = STREAMS[stream][1].map(([k, name]) =>
      `<button class="scr-tab${k === subject ? " is-active" : ""}" role="tab" aria-selected="${k === subject}" data-subject="${k}">${name}</button>`).join("");
  }
  // section height can change, so re-measure the scroll scenes and the roadmap path
  const relayout = () => window.dispatchEvent(new Event("resize"));
  $("#scr-streams").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || +b.dataset.i === stream) return;
    stream = +b.dataset.i; subject = STREAMS[stream][1][0][0];
    renderPicker(); renderTiers(subject); relayout();
  });
  $("#scr-subjects").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || b.dataset.subject === subject) return;
    subject = b.dataset.subject; renderPicker(); renderTiers(subject); relayout();
  });
  renderPicker(); renderTiers(subject);

  /* ================= SCHEDULE ================= */
  const span = DAY.to - DAY.from;
  const clock = (h) => { const hh = Math.floor(h), mm = Math.round((h - hh) * 60); return `${((hh + 11) % 12) + 1}:${String(mm).padStart(2, "0")}`; };
  const dur = (h) => (h >= 1 ? `${h} h` : `${Math.round(h * 60)} min`);
  $("#scr-daybar").innerHTML = SCHEDULE.map((s, i) => {
    const w = ((s.b - s.a) / span) * 100;
    return s.n
      ? `<span class="seg seg--block" style="--c:${s.c};--i:${i};width:${w}%" title="Block ${s.n}: ${s.name}, ${clock(s.a)}–${clock(s.b)}">${s.n}</span>`
      : `<span class="seg" style="--i:${i};width:${w}%"></span>`;
  }).join("");
  $("#scr-dayticks").innerHTML = [8, 10, 12, 14, 16, 18, 20, 22].map((h) =>
    `<span style="left:${((h - DAY.from) / span) * 100}%">${clock(h).replace(":00", "")} ${h < 12 ? "am" : "pm"}</span>`).join("");
  $("#scr-blocks").innerHTML = SCHEDULE.filter((s) => s.n).map((s, i) =>
    `<li class="scr-block" style="--c:${s.c};--i:${i}"><div class="scr-block__top"><span class="scr-block__n">Block ${s.n}</span><span class="scr-block__dur">${dur(s.b - s.a)}</span></div><h3>${s.name}</h3><p>${s.what}</p><span class="scr-block__time">${clock(s.a)} – ${clock(s.b)}</span></li>`).join("");


  /* ================= STACK TRANSITION: chapter order → daily routine ================= */
  const under = $("#scr-under"), over = $("#scr-day");
  const dayIn = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); dayIn.unobserve(e.target); }
  }), { threshold: 0.35 });
  [$(".scr-dayline"), $("#scr-blocks")].forEach((el) => dayIn.observe(el));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function setStick() { under.style.setProperty("--stick", Math.min(0, window.innerHeight - under.offsetHeight) + "px"); }
  function onStack() {
    if (reduce) return;
    const top = over.getBoundingClientRect().top, vh = window.innerHeight;
    const p = Math.max(0, Math.min(1, (vh - top) / vh));
    under.style.setProperty("--p", p.toFixed(3));
  }
  setStick(); onStack();
  window.addEventListener("scroll", () => requestAnimationFrame(onStack), { passive: true });
  window.addEventListener("resize", () => { setStick(); onStack(); });


  /* ================= SCROLL SCENES (smoothed) =================
     Both scenes use the same move: the section stays pinned for a while, then breaks into
     pixels (top first) and the next section rises in underneath.
     1. Intro: hero → habits.   2. Turn: daily timetable → roadmap (Phase 1). */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const ease = (t) => t * t * (3 - 2 * t);
  function rand(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }

  // Clips an element to a grid of cells; render(t) removes the fraction t of them, top rows first.
  function makeDissolver(el, seed) {
    let cells, cols = 0, rows = 0, cell = 40, lastQ = -1;
    const STEPS = 160;
    return {
      layout(visTop = 0, visH = el.offsetHeight) {   // visTop/visH: the part of el that is on screen
        const W = el.offsetWidth, Hh = el.offsetHeight;
        cell = Math.max(40, Math.round(W / 26));
        cols = Math.ceil(W / cell); rows = Math.ceil(Hh / cell);
        const r = rand(seed);
        cells = new Float32Array(cols * rows);
        for (let y = 0; y < rows; y++) {
          const yy = clamp01((y * cell + cell / 2 - visTop) / Math.max(1, visH));
          for (let x = 0; x < cols; x++) cells[y * cols + x] = r() * 0.38 + yy * 0.62;
        }
        lastQ = -1;
      },
      render(t) {
        const q = Math.round(clamp01(t) * STEPS);
        if (q === lastQ) return; lastQ = q;
        if (q === 0) { el.style.clipPath = ""; el.style.visibility = ""; return; }
        if (q >= STEPS) { el.style.visibility = "hidden"; return; }
        el.style.visibility = "";
        const th = q / STEPS; let path = "";
        for (let y = 0; y < rows; y++) {
          let run = -1;
          for (let x = 0; x <= cols; x++) {
            const keep = x < cols && cells[y * cols + x] >= th;
            if (keep && run < 0) run = x;
            if (!keep && run >= 0) { path += `M${run * cell} ${y * cell}h${(x - run) * cell}v${cell}h-${(x - run) * cell}z`; run = -1; }
          }
        }
        el.style.clipPath = path ? `path('${path}')` : "inset(50%)";
      },
    };
  }
  // shared timing: nothing for the first 25% of the runway, pixels gone at ~80%, next section rises in at the end
  const phaseOfScene = (p) => {
    const dd = clamp01((p - 0.25) / 0.68);
    return { dd, cut: Math.min(1, dd / 0.8), rise: ease(clamp01((dd - 0.6) / 0.4)) };
  };

  // ---- intro ----
  const intro = $("#scr-intro"), hero = $("#scr-hero"), habits = $("#scr-rules");
  const heroD = makeDissolver(hero, 1234);
  let introStatic = false;
  // Shrink a pinned section's content (CSS zoom via --fit) so it always fits the window height,
  // instead of giving up on the effect on shorter laptop screens or zoomed-in browsers.
  function fitToWindow(el) {
    el.style.setProperty("--fit", 1);
    const kids = [...el.children]; if (!kids.length) return 1;
    const first = kids[0], last = kids[kids.length - 1], cs = getComputedStyle(el);
    const need = last.offsetTop + last.offsetHeight - first.offsetTop + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const fit = Math.min(1, (window.innerHeight - 8) / Math.max(1, need));
    el.style.setProperty("--fit", fit.toFixed(3));
    return fit;
  }
  function layoutIntro() {
    intro.classList.remove("is-static");
    const fit = Math.min(fitToWindow(hero), fitToWindow(habits));
    introStatic = reduceMotion || window.innerWidth < 700 || fit < 0.6;   // phones / very short windows: plain stacked sections
    intro.classList.toggle("is-static", introStatic);
    if (introStatic) { hero.style.removeProperty("--fit"); habits.style.removeProperty("--fit"); }
    heroD.layout();
  }
  function introTarget() {
    const rect = intro.getBoundingClientRect();
    if (introStatic) return clamp01(-rect.top / Math.max(1, hero.offsetHeight));
    return clamp01(-rect.top / Math.max(1, intro.offsetHeight - window.innerHeight));
  }
  function renderIntro(p) {
    if (introStatic) {   // small screens: plain scroll, no dissolve
      const dd = clamp01((p - 0.15) / 0.85);
      hero.style.setProperty("--d", 0); habits.style.setProperty("--d", 1);
      heroD.render(0);   // phones: no pixel effect, sections just scroll
      if (habits.getBoundingClientRect().top < window.innerHeight * 0.6) countHabits();   // count once the habits are on screen (or already passed)
      return;
    }
    const s = phaseOfScene(p);
    hero.style.setProperty("--d", s.dd.toFixed(3)); habits.style.setProperty("--d", s.rise.toFixed(3));
    heroD.render(s.cut);
    if (s.rise > 0.8) countHabits();
  }

  // ---- habits: cards rise in one after another (CSS, driven by --d); then the numbers count up and reels count down to 0 ----
  const habitNums = [];
  $$(".scr-rulecard__fig").forEach((fig, ci) => {
    fig.innerHTML = fig.innerHTML.replace(/\d+/g, (n) => `<b class="scr-num" data-to="${n}" data-from="${ci === 2 ? 99 : 0}">${n}</b>`);
  });
  $$(".scr-num").forEach((el) => { habitNums.push(el); if (!reduceMotion) el.textContent = el.dataset.from; });
  let habitsCounted = reduceMotion;
  function countHabits() {
    if (habitsCounted) return; habitsCounted = true;
    habitNums.forEach((el) => {
      const from = +el.dataset.from, to = +el.dataset.to, ci = $$(".scr-rulecard").indexOf(el.closest(".scr-rulecard"));
      const dur = 1100 + ci * 250, t0 = performance.now() + ci * 120;
      const step = (now) => {
        const k = clamp01((now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(from + (to - from) * e);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  // ---- turn: timetable → roadmap ----
  const turn = $("#scr-turn"), sheet = $("#scr-day"), roadwrap = $("#scr-roadwrap"), road = $("#scr-road"), spacer = $("#scr-spacer");
  const sheetD = makeDissolver(sheet, 4321);
  const RUN2 = () => window.innerHeight * 1.4;   // same runway as the intro
  let sheetTop = 0, turnStatic = false;
  function layoutTurn() {
    turnStatic = reduceMotion || window.innerWidth < 700;   // phones: timetable and roadmap just scroll
    turn.classList.toggle("is-static", turnStatic); roadwrap.classList.toggle("is-static", turnStatic);
    if (turnStatic) { road.style.removeProperty("--d"); sheet.style.clipPath = ""; return; }
    const sh = sheet.offsetHeight, vh = window.innerHeight, run = RUN2();
    sheetTop = Math.min(0, vh - sh);                 // tall sheet (phones): pin with its bottom on screen
    sheet.style.setProperty("--top", sheetTop + "px");
    turn.style.height = sh + run + "px";
    spacer.style.height = run + "px";
    roadwrap.style.marginTop = -(Math.min(sh, vh) + run) + "px";   // roadmap pins at the same moment, right underneath
    sheetD.layout(-sheetTop, vh);
  }
  function turnTarget() { return turnStatic ? 1 : clamp01((sheetTop - turn.getBoundingClientRect().top) / RUN2()); }
  function renderTurn(p) {
    if (turnStatic) return;
    const s = phaseOfScene(p);
    road.style.setProperty("--d", s.rise.toFixed(3));
    sheetD.render(s.cut);
    sheet.style.pointerEvents = s.cut > 0.5 ? "none" : "";
  }

  // ---- Red / Yellow / Green: grey-blue until the card is on screen, then each glows into its colour ----
  const lights = $(".scr-lights");
  if (!reduceMotion && "IntersectionObserver" in window && CSS.supports?.("color", "color-mix(in oklab, red 50%, blue)")) {
    lights.classList.add("js-glow");
    const lit = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-lit"); lit.unobserve(e.target); }
    }), { threshold: 0.6 });
    $$(".scr-lights .scr-light").forEach((el) => lit.observe(el));
  }

  // ---- mistakes: card pins; each "Don't" gets struck through, slides left, and its fix slides out from under it ----
  const mscene = $("#scr-mscene"), mcard = $("#scr-mcard"), mrun = $("#scr-mrun");
  const mrows = $$("#scr-mcard .scr-dodont > div");   // [header, row1..row5]
  let mTop = 0, mLive = false;
  const MRUN = () => window.innerHeight * 1.3;
  function layoutM() {
    mLive = !reduceMotion;
    mscene.classList.toggle("is-live", mLive);
    if (!mLive) return;
    const ch = mcard.offsetHeight, vh = window.innerHeight;
    mTop = ch < vh ? Math.round((vh - ch) / 2) : vh - ch;
    mcard.style.setProperty("--mt", mTop + "px");
    mrun.style.height = MRUN() + "px";
  }
  function mTarget() { return mLive ? clamp01((mTop + mcard.offsetHeight - mrun.getBoundingClientRect().top) / MRUN()) : 1; }
  function renderM(p) {
    if (!mLive) return;
    const pp = clamp01((p - 0.06) / 0.88), n = mrows.length - 1;
    for (let i = 0; i < n; i++) {
      const r = clamp01((pp - i * 0.16) / 0.36);
      const s = ease(clamp01(r / 0.45)), m = ease(clamp01((r - 0.35) / 0.65));
      mrows[i + 1].style.setProperty("--s", s.toFixed(3));
      mrows[i + 1].style.setProperty("--m", m.toFixed(3));
      if (i === 0) mrows[0].style.setProperty("--m", m.toFixed(3));
    }
  }

  // ---- loop: lerp each scene toward its scroll position for smooth, weighty motion ----
  const scenes = [
    { target: introTarget, render: renderIntro, tau: 110, v: 0 },
    { target: turnTarget, render: renderTurn, tau: 130, v: 0 },
    { target: mTarget, render: renderM, tau: 110, v: 0 },
  ];
  // Smoothing is time-based (same feel at 30, 60 or 144 fps) and never trails the scroll by more than MAX_LAG,
  // so a fast scroll can't leave half a dissolved section on screen after it unpins.
  const MAX_LAG = 0.12;
  let looping = false, lastT = 0;
  function tick(now) {
    const dt = Math.min(100, lastT ? now - lastT : 16.7); lastT = now;
    let moving = false;
    // read every scroll position first, then write styles: mixing the two forces extra layout work each frame
    const targets = scenes.map((sc) => sc.target());
    scenes.forEach((sc, i) => {
      const t = targets[i];
      sc.v += (t - sc.v) * (1 - Math.exp(-dt / sc.tau));
      sc.v = Math.max(t - MAX_LAG, Math.min(t + MAX_LAG, sc.v));
      if (Math.abs(t - sc.v) < 0.0005) sc.v = t; else moving = true;
    });
    scenes.forEach((sc) => sc.render(sc.v));
    if (moving) requestAnimationFrame(tick); else { looping = false; lastT = 0; }
  }
  const kick = () => { if (!looping) { looping = true; requestAnimationFrame(tick); } };
  function layoutScenes() {
    layoutIntro(); layoutTurn(); layoutM();
    for (const sc of scenes) { sc.v = sc.target(); sc.render(sc.v); }
  }
  window.addEventListener("scroll", kick, { passive: true });
  let lt; window.addEventListener("resize", () => { clearTimeout(lt); lt = setTimeout(() => { layoutScenes(); buildPath(); }, 150); });
  layoutScenes();

  /* ================= ROADMAP ================= */
  const list = (items, cls) => `<ol class="${cls}">${items.map((x) => `<li>${x}</li>`).join("")}</ol>`;
  let side = 0;
  $("#scr-stops").innerHTML = STOPS.map((s) => {
    const p = PHASES[s.phase ?? PHASES.indexOf(phaseOf(s.day))];
    if (s.type === "gate") {
      const node = s.finish ? `<small>Day</small><b>60</b>` : `<small>Phase</small><b>${s.phase + 1}</b>`;
      const head = `<div class="scr-gcard__head"><span class="scr-gcard__days">${s.finish ? "Day 60 · Exam day" : `Phase ${s.phase + 1} · Day ${p.from} to ${p.to}`}</span><h3>${s.finish ? "Exam ready" : p.name}</h3><p class="scr-gcard__goal">${s.goal}</p><p class="scr-gcard__about scr-more">${s.about}</p></div>`;
      const cols = s.every ? `<div class="scr-gcard__cols"><div><h4>What to do every day</h4>${list(s.every, "scr-every")}</div><div class="scr-done scr-more"><h4>This phase is done when</h4>${list(s.done, "")}</div></div>` : "";
      const more = s.every ? `<button class="scr-more__btn" aria-expanded="false">How you know it's done</button>` : "";
      return `<li class="scr-gate${s.finish ? " scr-gate--finish" : ""}" style="--c:${p.c}" data-day="${s.day}" id="scr-phase-${s.finish ? "end" : s.phase}"><div class="scr-gate__node scr-anchor">${node}</div><article class="scr-gcard">${head}${cols}${more}</article></li>`;
    }
    const cls = side++ % 2 ? "scr-stop--r" : "scr-stop--l";
    return `<li class="scr-stop ${cls}" style="--c:${p.c}" data-day="${s.day}"><span class="scr-node scr-anchor${String(s.label || "").length > 2 ? " scr-node--range" : ""}"><small>${s.label ? "Days" : "Day"}</small><b>${s.label || s.day}</b></span><article class="scr-mcard"><span class="scr-mcard__day">${s.when}</span><h3>${s.title}</h3><p>${s.text}</p>${s.steps || s.why ? `<div class="scr-more">${s.steps ? list(s.steps, "scr-steps") : ""}${s.why ? `<p class="scr-mcard__why"><b>Why:</b> ${s.why}</p>` : ""}</div><button class="scr-more__btn" aria-expanded="false">Show the steps</button>` : ""}</article></li>`;
  }).join("");

  /* ---------- path ---------- */
  const pathBox = $("#scr-path"), svg = $("#scr-path-svg"), bg = $("#scr-path-bg"), fg = $("#scr-path-fg"), runner = $("#scr-runner"), bands = $("#scr-bands");
  const stopEls = $$("#scr-stops > li");
  // phones: long parts of each card are folded behind a button (see .scr-more in CSS)
  $("#scr-stops").addEventListener("click", (e) => {
    const btn = e.target.closest(".scr-more__btn"); if (!btn) return;
    const card = btn.closest("article"), open = card.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", open);
    buildPath();   // card height changed, so the curvy line must be re-routed
  });
  const NS = "http://www.w3.org/2000/svg";
  let total = 0, samples = [], pts = [];

  const defs = document.createElementNS(NS, "defs");
  defs.innerHTML = '<linearGradient id="scr-grad" gradientUnits="userSpaceOnUse" x1="0" x2="0"></linearGradient>';
  svg.prepend(defs);
  const grad = defs.firstChild;
  fg.setAttribute("stroke", "url(#scr-grad)");

  function buildPath() {
    const box = pathBox.getBoundingClientRect();
    if (!box.width) return;
    svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    pts = stopEls.map((li) => {
      const r = li.querySelector(".scr-anchor").getBoundingClientRect();
      return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top];
    });
    const mobile = box.width < 700;
    let d = `M ${pts[0][0]} ${pts[0][1] - 60} L ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], dy = y1 - y0;
      const w = mobile ? (i % 2 ? 14 : -14) : 0;
      d += ` C ${x0 + w} ${y0 + dy * 0.5}, ${x1 + w} ${y1 - dy * 0.5}, ${x1} ${y1}`;
    }
    bg.setAttribute("d", d); fg.setAttribute("d", d);
    total = fg.getTotalLength();
    fg.style.strokeDasharray = total;
    samples = [];
    for (let l = 0; l <= total; l += 6) samples.push([l, fg.getPointAtLength(l).y]);
    samples.push([total, fg.getPointAtLength(total).y]);

    const gates = stopEls.map((li, i) => [li, i]).filter(([li]) => li.classList.contains("scr-gate") && !li.classList.contains("scr-gate--finish"));
    grad.setAttribute("y1", 0); grad.setAttribute("y2", box.height);
    // Each phase keeps its own colour; just before the next phase the line (and the tint behind it)
    // steps through 4 in-between colours instead of switching in one hard cut.
    const H = box.height, BLEND_STEPS = 4, ZONE = window.innerWidth < 700 ? 110 : 160;
    const hex = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16));
    const mix = (x, y, t) => "#" + hex(x).map((v, k) => Math.round(v + (hex(y)[k] - v) * t).toString(16).padStart(2, "0")).join("");
    const stop = (y, c) => `<stop offset="${Math.max(0, Math.min(1, y / H))}" stop-color="${c}"/>`;
    const band = (y0, y1, c) => `<rect class="scr-band" x="-2000" width="${box.width + 4000}" y="${y0 - 120}" height="${Math.max(0, y1 - y0)}" fill="${c}"/>`;
    let stops = "", bandSvg = "";
    gates.forEach(([, i], g) => {
      const c = PHASES[g].c, y = pts[i][1], nextGate = gates[g + 1];
      const next = nextGate ? pts[nextGate[1]][1] : H;
      const end = nextGate ? Math.max(y, next - ZONE) : next;
      stops += stop(y, c) + stop(end, c); bandSvg += band(y, end, c);
      if (!nextGate) return;
      const c2 = PHASES[g + 1].c, step = (next - end) / BLEND_STEPS;
      for (let k = 1; k <= BLEND_STEPS; k++) {
        const m = mix(c, c2, k / (BLEND_STEPS + 1)), y0 = end + (k - 1) * step, y1 = end + k * step;
        stops += stop(y0, m) + stop(y1, m); bandSvg += band(y0, y1, m);
      }
    });
    grad.innerHTML = stops; bands.innerHTML = bandSvg;
    onScroll();
  }
  const lengthAtY = (y) => { if (y <= samples[0][1]) return 0; for (let i = 1; i < samples.length; i++) if (samples[i][1] >= y) return samples[i][0]; return total; };

  /* ---------- scroll ---------- */
  const pill = $("#scr-daypill"), pillDay = $("#scr-pill-day"), pillPhase = $("#scr-pill-phase"), pillBar = $("#scr-pill-bar");
  let ticking = false;
  function onScroll() {
    ticking = false;
    if (!samples.length) return;
    const box = pathBox.getBoundingClientRect();
    const y = window.innerHeight * 0.6 - box.top;
    const len = lengthAtY(y);
    fg.style.strokeDashoffset = total - len;
    const p = fg.getPointAtLength(len);
    runner.setAttribute("cx", p.x); runner.setAttribute("cy", p.y);
    runner.style.opacity = len > 2 && len < total - 2 ? 1 : 0;
    stopEls.forEach((li, i) => li.classList.toggle("is-lit", pts[i][1] <= y + 4));

    let day = 1;
    for (let i = 0; i < pts.length; i++) {
      if (y >= pts[i][1]) day = +stopEls[i].dataset.day;
      if (i < pts.length - 1 && y >= pts[i][1] && y < pts[i + 1][1]) {
        const a = +stopEls[i].dataset.day, b = +stopEls[i + 1].dataset.day;
        day = Math.floor(a + (b - a) * ((y - pts[i][1]) / (pts[i + 1][1] - pts[i][1])));
      }
    }
    day = Math.max(1, Math.min(60, day));
    const ph = phaseOf(day);
    pillDay.textContent = `Day ${day}`; pillPhase.textContent = ph.name;
    pill.style.setProperty("--pp", ((day / 60) * 100).toFixed(2) + "%");
    pill.classList.toggle("is-on", box.top < window.innerHeight * 0.5 && box.bottom > window.innerHeight * 0.7);
  }
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(buildPath, 120); });
  (document.fonts?.ready || Promise.resolve()).then(() => { layoutScenes(); buildPath(); });
  window.addEventListener("load", buildPath);
  buildPath();

  /* ---------- jumping from the glance strip ---------- */
  const goTo = (el) => el && el.scrollIntoView({ behavior: "smooth", block: "start" });
  root.addEventListener("click", (e) => {
    const ph = e.target.closest(".scr-phase"); if (ph) return goTo($("#scr-phase-" + ph.dataset.phase));
    const c = e.target.closest(".scr-cell");
    if (c) { const d = +c.dataset.day; let tgt = stopEls[0]; stopEls.forEach((li) => { if (+li.dataset.day <= d) tgt = li; }); goTo(tgt); }
  });

})();
