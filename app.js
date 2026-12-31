(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  const STORAGE_KEY = "prashanth_devops_hub_v1";

  const defaultState = {
    theme: "light",
    dailyGoal: DATA.metrics.dailyGoal || 10,
    tasks: {},
    taskDates: {},
    commandStatus: {},
    commandDates: {},
    logs: [],
    openStages: { "stage-1": true }
  };

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme === "dark" ? "dark" : "light",
        dailyGoal: Number(parsed.dailyGoal) > 0 ? Math.min(50, Number(parsed.dailyGoal)) : defaultState.dailyGoal,
        tasks: parsed.tasks || {},
        taskDates: parsed.taskDates || {},
        commandStatus: parsed.commandStatus || {},
        commandDates: parsed.commandDates || {},
        logs: Array.isArray(parsed.logs) ? parsed.logs : [],
        openStages: parsed.openStages || { "stage-1": true }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  let cmdFilter = "all";
  let cmdSearch = "";
  let catalogCat = "all";
  let quizAnswers = {};

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast("Could not save to localStorage");
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getCmdStatus(cmd) {
    return state.commandStatus[cmd.id] || cmd.status;
  }

  function getCmdLearnedDate(cmd) {
    if (getCmdStatus(cmd) !== "learned") return null;
    if (cmd.id in state.commandDates) return state.commandDates[cmd.id];
    return cmd.learnedDate || DATA.metrics.startedDate;
  }

  function parseQuizPct(label) {
    if (!label) return null;
    const m = String(label).match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);
    if (!m) return null;
    const num = Number(m[1]);
    const den = Number(m[2]);
    if (!den || den <= 0) return null;
    return { num, den, pct: Math.round((num / den) * 100) };
  }

  function computeDailyBreakdown() {
    const map = {};
    const ensure = (date) => {
      if (!map[date]) map[date] = { date, cmds: 0, tasks: 0, logItems: 0, quiz: null };
      return map[date];
    };

    DATA.commands.forEach((c) => {
      const d = getCmdLearnedDate(c);
      if (d) ensure(d).cmds += 1;
    });

    DATA.roadmap.forEach((stage) => {
      stage.tasks.forEach((t) => {
        const checked = t.id in state.tasks ? state.tasks[t.id] : t.done;
        if (checked) {
          const d = state.taskDates[t.id] || t.doneDate || DATA.metrics.startedDate;
          ensure(d).tasks += 1;
        }
      });
    });

    getAllLogs().forEach((l) => {
      if (!l.date) return;
      const entry = ensure(l.date);
      if (Number(l.learnedCount) > 0) entry.logItems += Number(l.learnedCount);
      const q = parseQuizPct(l.score);
      if (q && !entry.quiz) entry.quiz = q;
    });

    const totalCmdPool = DATA.commands.length;
    const goal = Math.max(1, Number(state.dailyGoal) || 10);

    return Object.values(map)
      .map((entry) => {
        const itemsLearned = Math.max(entry.cmds + entry.tasks, entry.logItems);
        const goalPctRaw = Math.round((itemsLearned / goal) * 100);
        const poolPct = totalCmdPool ? Math.round((entry.cmds / totalCmdPool) * 100) : 0;
        return {
          ...entry,
          itemsLearned,
          goal,
          goalPctRaw,
          goalPctBar: Math.min(100, goalPctRaw),
          poolPct,
          totalCmdPool
        };
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }

  function getAllLogs() {
    return [...state.logs, ...DATA.checkInLog];
  }

  function applyTheme() {
    document.body.classList.toggle("dark", state.theme === "dark");
    document.body.classList.toggle("light", state.theme !== "dark");
    document.getElementById("btn-theme").textContent = state.theme === "dark" ? "Light mode" : "Dark mode";
  }

  function switchTab(tabId) {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".view").forEach((view) => {
      view.classList.toggle("active", view.id === "view-" + tabId);
    });
  }

  function computeProgress() {
    let total = 0;
    let done = 0;
    DATA.roadmap.forEach((stage) => {
      stage.tasks.forEach((t) => {
        total += 1;
        const checked = t.id in state.tasks ? state.tasks[t.id] : t.done;
        if (checked) done += 1;
      });
    });
    const learnedCmds = DATA.commands.filter((c) => getCmdStatus(c) === "learned").length;
    const reviewCmds = DATA.commands.filter((c) => getCmdStatus(c) === "review").length;
    const nextCmds = DATA.commands.filter((c) => getCmdStatus(c) === "next");
    return {
      total,
      done,
      pct: total ? Math.round((done / total) * 100) : 0,
      learnedCmds,
      reviewCmds,
      nextCmds
    };
  }

  function renderStats() {
    const p = computeProgress();
    const quizInfo = parseQuizPct(DATA.metrics.latestQuizLabel);
    const cmdPoolPct = Math.round((p.learnedCmds / DATA.commands.length) * 100);
    document.getElementById("stat-roadmap-pct").textContent = p.pct + "%";
    document.getElementById("stat-roadmap-bar").style.width = p.pct + "%";
    document.getElementById("stat-roadmap-count").textContent = `${p.done} / ${p.total} tasks complete`;
    document.getElementById("stat-cmd-learned").textContent = String(p.learnedCmds);
    document.getElementById("stat-cmd-sub").textContent = `${cmdPoolPct}% of Stage 1A pool (${p.learnedCmds} / ${DATA.commands.length})`;
    document.getElementById("stat-cmd-review").textContent = String(p.reviewCmds);
    document.getElementById("stat-quiz-score").textContent = quizInfo ? `${DATA.metrics.latestQuizLabel} (${quizInfo.pct}%)` : DATA.metrics.latestQuizLabel;
    document.getElementById("stat-quiz-note").textContent = DATA.metrics.latestQuizNote;
    const utilLinux = document.getElementById("util-linux-stat");
    const utilQuiz = document.getElementById("util-quiz-stat");
    if (utilLinux) utilLinux.textContent = `Linux: ${cmdPoolPct}%`;
    if (utilQuiz) utilQuiz.textContent = quizInfo ? `Quiz: ${DATA.metrics.latestQuizLabel} (${quizInfo.pct}%)` : `Quiz: ${DATA.metrics.latestQuizLabel}`;

    const promoQuiz = document.getElementById("promo-quiz");
    const promoStage = document.getElementById("promo-stage");
    if (promoQuiz) promoQuiz.textContent = quizInfo ? `${DATA.metrics.latestQuizLabel} (${quizInfo.pct}%) on Total Mastery Quiz` : DATA.metrics.latestQuizLabel;
    if (promoStage) promoStage.textContent = `Stage 1A Linux · ${p.learnedCmds} / ${DATA.commands.length} cmds (${cmdPoolPct}%)`;

    const nextEl = document.getElementById("overview-next");
    nextEl.innerHTML = p.nextCmds.length
      ? p.nextCmds.map((c) => `<span class="tag mono">${esc(c.cmd)}</span>`).join("")
      : `<span class="badge badge-learned">All queued commands learned!</span>`;

    renderDailyProgress();
  }

  function renderDailyProgress() {
    const days = computeDailyBreakdown();
    const today = todayISO();
    const activeDay = days.find((d) => d.date === today) || days[0];
    const goalInput = document.getElementById("daily-goal-input");
    if (goalInput && document.activeElement !== goalInput) {
      goalInput.value = String(state.dailyGoal);
    }

    if (!activeDay) return;

    const dayLabel = activeDay.date === today ? `Today (${activeDay.date})` : `Latest study day (${activeDay.date})`;
    document.getElementById("daily-subtitle").textContent = `${dayLabel} · Updates live as you mark commands learned, check off roadmap tasks, or log sessions.`;
    const promoDaily = document.getElementById("promo-daily");
    if (promoDaily) promoDaily.textContent = `${activeDay.goalPctRaw}% of goal on ${activeDay.date} (${activeDay.itemsLearned} / ${activeDay.goal} items)`;

    const quizPct = activeDay.quiz ? activeDay.quiz.pct : 0;
    const quizDetail = activeDay.quiz ? `${activeDay.quiz.num} / ${activeDay.quiz.den} (quiz score)` : "No quiz logged for this day";

    document.getElementById("daily-meters").innerHTML = `
      <div class="meter-box">
        <div class="meter-head">
          <span>Daily Target</span>
          <span class="meter-pct ${activeDay.goalPctRaw >= 100 ? "green" : ""}">${activeDay.goalPctRaw}%</span>
        </div>
        <div class="progress-track"><div class="progress-fill ${activeDay.goalPctRaw >= 100 ? "green" : ""}" style="width:${activeDay.goalPctBar}%"></div></div>
        <div class="meter-detail">${activeDay.itemsLearned} / ${activeDay.goal} items learned on ${esc(activeDay.date)}</div>
      </div>
      <div class="meter-box">
        <div class="meter-head">
          <span>Stage 1A Command Pool</span>
          <span class="meter-pct">${activeDay.poolPct}%</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, activeDay.poolPct)}%"></div></div>
        <div class="meter-detail">${activeDay.cmds} / ${activeDay.totalCmdPool} tracked commands mastered that day</div>
      </div>
      <div class="meter-box">
        <div class="meter-head">
          <span>Quiz Accuracy</span>
          <span class="meter-pct ${quizPct >= 75 ? "green" : "amber"}">${activeDay.quiz ? quizPct + "%" : "—"}</span>
        </div>
        <div class="progress-track"><div class="progress-fill ${quizPct >= 75 ? "green" : "amber"}" style="width:${quizPct}%"></div></div>
        <div class="meter-detail">${esc(quizDetail)}</div>
      </div>
    `;

    document.getElementById("daily-history").innerHTML = days
      .map(
        (d) => `
      <div class="daily-bar-row">
        <div class="mono" style="font-weight:600">${esc(d.date)}</div>
        <div class="progress-track" style="margin-top:0">
          <div class="progress-fill ${d.goalPctRaw >= 100 ? "green" : ""}" style="width:${d.goalPctBar}%"></div>
        </div>
        <div class="daily-bar-meta">
          <strong>${d.goalPctRaw}%</strong> of goal (${d.itemsLearned}/${d.goal}) · ${d.poolPct}% cmds${d.quiz ? ` · Quiz ${d.quiz.pct}%` : ""}
        </div>
      </div>`
      )
      .join("");
  }

  function renderLogsInto(containerId, limit) {
    const logs = getAllLogs();
    const slice = limit ? logs.slice(0, limit) : logs;
    document.getElementById(containerId).innerHTML = slice
      .map(
        (l) => `
      <div class="log-item">
        <div class="log-head">
          <span class="log-title">${esc(l.title)}</span>
          <span class="log-date">${esc(l.date)}${l.score ? ` · ${esc(l.score)}` : ""}</span>
        </div>
        <p class="log-summary">${esc(l.summary)}</p>
      </div>`
      )
      .join("");
  }

  function renderCatalog() {
    const rail = document.getElementById("catalog-rail");
    const grid = document.getElementById("catalog-grid");
    if (!rail || !grid || !Array.isArray(DATA.catalog)) return;

    rail.innerHTML = DATA.catalog
      .map(
        (cat) =>
          `<button type="button" class="rail-btn ${cat.id === catalogCat ? "active" : ""}" data-cat="${esc(cat.id)}" role="tab" aria-selected="${cat.id === catalogCat}">${esc(cat.label)}</button>`
      )
      .join("");

    const active = DATA.catalog.find((c) => c.id === catalogCat) || DATA.catalog[0];
    grid.innerHTML = active.items
      .map((item) => {
        const badgeCls =
          item.tone === "learned" ? "badge-learned" : item.tone === "review" ? "badge-review" : "badge-next";
        return `
        <article class="service-card">
          <div class="service-top">
            <span class="service-tag">${esc(item.tag)}</span>
            <span class="badge ${badgeCls}">${esc(item.badge)}</span>
          </div>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.desc)}</p>
          <button type="button" class="service-link" data-jump="${esc(item.jump)}">${esc(item.actionLabel)} →</button>
        </article>`;
      })
      .join("");
  }

  function renderCases() {
    const el = document.getElementById("overview-cases");
    if (!el) return;
    el.innerHTML = DATA.projects
      .map(
        (pr) => `
      <article class="case-card">
        <div class="role-head">
          <h3>${esc(pr.title)}</h3>
          <span class="badge ${pr.status.startsWith("Completed") ? "badge-learned" : "badge-next"}">${esc(pr.status)}</span>
        </div>
        <p>${esc(pr.description)}</p>
        <div class="tag-list">${pr.stack.map((st) => `<span class="tag mono" style="font-size:0.74rem">${esc(st)}</span>`).join("")}</div>
      </article>`
      )
      .join("");
  }

  function renderOverview() {
    document.getElementById("brand-name").textContent = "prashanth";
    document.getElementById("hero-summary").textContent = DATA.profile.summary;
    const footerName = document.getElementById("footer-name");
    if (footerName) footerName.textContent = DATA.profile.name;
    document.getElementById("overview-practice").innerHTML = DATA.practiceHighlights
      .map((item) => `<li>${esc(item)}</li>`)
      .join("");
    renderLogsInto("overview-logs", 3);
    renderCatalog();
    renderCases();
    renderStats();
  }

  function renderRoadmap() {
    const container = document.getElementById("roadmap-container");
    container.innerHTML = DATA.roadmap
      .map((stage) => {
        const doneCount = stage.tasks.filter((t) => (t.id in state.tasks ? state.tasks[t.id] : t.done)).length;
        const pct = Math.round((doneCount / stage.tasks.length) * 100);
        const isOpen = !!state.openStages[stage.id];
        const statusBadge =
          doneCount === stage.tasks.length
            ? `<span class="badge badge-learned">Done</span>`
            : stage.status === "in_progress" || doneCount > 0
              ? `<span class="badge badge-review">In Progress</span>`
              : `<span class="badge badge-neutral">Not Started</span>`;
        return `
        <div class="stage-card ${isOpen ? "open" : ""}" data-stage="${esc(stage.id)}">
          <button class="stage-header" type="button" data-toggle-stage="${esc(stage.id)}">
            <div class="stage-num">${stage.number}</div>
            <div>
              <div class="stage-title">${esc(stage.title)} ${statusBadge}</div>
              <div class="stage-sub">${esc(stage.subtitle)}</div>
            </div>
            <div class="stage-meta">
              <div style="font-size:0.8rem;font-weight:600">${doneCount} / ${stage.tasks.length} · ${pct}%</div>
              <div class="progress-track" style="margin-top:5px"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>
          </button>
          <div class="stage-body">
            ${stage.tasks
              .map((t) => {
                const checked = t.id in state.tasks ? state.tasks[t.id] : t.done;
                return `
                <label class="task-row ${checked ? "done" : ""}">
                  <input type="checkbox" data-task-id="${esc(t.id)}" ${checked ? "checked" : ""} />
                  <span>${esc(t.label)}</span>
                </label>`;
              })
              .join("")}
          </div>
        </div>`;
      })
      .join("");

    renderLogsInto("tracker-logs");
  }

  function statusMeta(status) {
    if (status === "learned") return { cls: "badge-learned", label: "Completed" };
    if (status === "review") return { cls: "badge-review", label: "Needs Review" };
    return { cls: "badge-next", label: "Up Next" };
  }

  function renderCommands() {
    const q = cmdSearch.trim().toLowerCase();
    const filtered = DATA.commands.filter((c) => {
      const st = getCmdStatus(c);
      if (cmdFilter !== "all" && st !== cmdFilter) return false;
      if (!q) return true;
      return (
        c.cmd.toLowerCase().includes(q) ||
        c.desc.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.note.toLowerCase().includes(q)
      );
    });

    const grid = document.getElementById("cmd-grid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--text-muted)">No commands match that filter.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((c) => {
        const st = getCmdStatus(c);
        const meta = statusMeta(st);
        const copyVal = c.cmd.split(" -> ")[0].split(" (")[0];
        return `
        <div class="cmd-card">
          <div class="cmd-top">
            <span class="cmd-code">${esc(c.cmd)}</span>
            <button class="badge ${meta.cls}" style="border:none;cursor:pointer" data-cycle-cmd="${esc(c.id)}" title="Click to cycle status">${meta.label}</button>
          </div>
          <div class="cmd-desc">${esc(c.desc)}</div>
          <div class="cmd-note">${esc(c.category)} · ${esc(c.note)}</div>
          <div class="cmd-footer">
            <span style="font-size:0.74rem;color:var(--text-faint)">Click badge to update</span>
            <button class="btn btn-sm" data-copy="${esc(copyVal)}">Copy</button>
          </div>
        </div>`;
      })
      .join("");
  }

  function renderQuiz() {
    const container = document.getElementById("quiz-container");
    let answered = 0;
    let correct = 0;

    container.innerHTML = DATA.quizQuestions
      .map((q, idx) => {
        const picked = quizAnswers[q.id];
        if (picked !== undefined) {
          answered += 1;
          if (picked === q.answer) correct += 1;
        }
        return `
        <div class="quiz-q">
          <div class="quiz-prompt">${idx + 1}. ${esc(q.prompt)}</div>
          <div class="quiz-opts">
            ${q.options
              .map((opt, oIdx) => {
                let cls = "opt-btn";
                if (picked !== undefined) {
                  if (oIdx === q.answer) cls += " correct";
                  else if (oIdx === picked) cls += " wrong";
                }
                return `<button type="button" class="${cls}" data-qid="${esc(q.id)}" data-oidx="${oIdx}">${esc(opt)}</button>`;
              })
              .join("")}
          </div>
          ${
            picked !== undefined
              ? `<div class="quiz-explain">${picked === q.answer ? "✅ Correct — " : "❌ Review — "}${esc(q.explain)}</div>`
              : ""
          }
        </div>`;
      })
      .join("");

    document.getElementById("quiz-live-score").textContent =
      answered === DATA.quizQuestions.length
        ? `Score: ${correct} / ${DATA.quizQuestions.length}`
        : `${answered} / ${DATA.quizQuestions.length} answered`;
  }

  function renderPortfolio() {
    const p = DATA.profile;
    document.getElementById("pf-name").textContent = p.name;
    document.getElementById("pf-headline").textContent = `${p.headline} · ${p.targetRole}`;
    document.getElementById("pf-meta").textContent = `${p.location} · ${p.experienceYears} experience${p.email ? ` · ${p.email}` : ""}`;
    document.getElementById("pf-summary").textContent = p.summary;
    document.getElementById("pf-links").innerHTML = `
      <a class="btn-outline btn-sm" href="${esc(p.linkedin)}" target="_blank" rel="noreferrer">LinkedIn</a>
      <a class="btn-outline btn-sm" href="${esc(p.github)}" target="_blank" rel="noreferrer">GitHub</a>
      ${p.email ? `<a class="btn-outline btn-sm" href="mailto:${esc(p.email)}">Email</a>` : ""}
    `;

    document.getElementById("pf-experience").innerHTML = DATA.experience
      .map(
        (exp) => `
      <div style="font-weight:700;margin-bottom:10px;color:var(--text)">${esc(exp.company)} <span style="font-weight:400;color:var(--text-faint)">· ${esc(exp.location)}</span></div>
      ${exp.roles
        .map(
          (r) => `
        <div class="role-block">
          <div class="role-head">
            <span class="role-title">${esc(r.title)}</span>
            <span class="role-period">${esc(r.period)}</span>
          </div>
          ${r.clientNote ? `<div class="role-client">${esc(r.clientNote)}</div>` : ""}
          <ul class="list-clean">${r.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
        </div>`
        )
        .join("")}`
      )
      .join("");

    document.getElementById("pf-skills").innerHTML = DATA.skills
      .map(
        (s) => `
      <div style="margin-bottom:14px">
        <div style="font-size:0.84rem;font-weight:600;margin-bottom:6px">${esc(s.group)}</div>
        <div class="tag-list">${s.items.map((it) => `<span class="tag">${esc(it)}</span>`).join("")}</div>
      </div>`
      )
      .join("");

    document.getElementById("pf-projects").innerHTML = DATA.projects
      .map(
        (pr) => `
      <div class="role-block">
        <div class="role-head">
          <span class="role-title" style="font-size:0.92rem">${esc(pr.title)}</span>
          <span class="badge ${pr.status.startsWith("Completed") ? "badge-learned" : "badge-next"}">${esc(pr.status)}</span>
        </div>
        <p style="margin:6px 0 8px;font-size:0.84rem;color:var(--text-muted)">${esc(pr.description)}</p>
        <div class="tag-list">${pr.stack.map((st) => `<span class="tag mono" style="font-size:0.74rem">${esc(st)}</span>`).join("")}</div>
      </div>`
      )
      .join("");

    document.getElementById("pf-education").innerHTML = DATA.education
      .map(
        (ed) => `
      <div style="margin-bottom:12px">
        <div style="font-weight:600;font-size:0.92rem">${esc(ed.degree)}</div>
        <div style="font-size:0.84rem;color:var(--text-muted)">${esc(ed.institution)}</div>
        <div style="font-size:0.78rem;color:var(--text-faint)">${esc(ed.period)}</div>
      </div>`
      )
      .join("");

    document.getElementById("pf-certs").innerHTML = DATA.certifications
      .map(
        (c) => `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
        <span style="font-size:0.86rem">${esc(c.name)}</span>
        <span class="badge ${c.status === "Completed" ? "badge-learned" : "badge-next"}">${esc(c.status)}</span>
      </div>`
      )
      .join("");

    document.getElementById("pf-languages").textContent = "Languages: " + DATA.profile.languages.join(", ");
  }

  function exportMarkdown() {
    const p = computeProgress();
    const days = computeDailyBreakdown();
    const dailyLines = days.map(
      (d) => `- **${d.date}:** **${d.goalPctRaw}%** of daily target (${d.itemsLearned}/${d.goal}) · **${d.poolPct}%** of Stage 1A commands (${d.cmds}/${d.totalCmdPool})${d.quiz ? ` · Quiz **${d.quiz.pct}%** (${d.quiz.num}/${d.quiz.den})` : ""}`
    );
    const learned = DATA.commands.filter((c) => getCmdStatus(c) === "learned").map((c) => `- [x] \`${c.cmd}\` — ${c.desc}`);
    const review = DATA.commands.filter((c) => getCmdStatus(c) === "review").map((c) => `- [ ] \`${c.cmd}\` — ${c.desc}`);
    const next = DATA.commands.filter((c) => getCmdStatus(c) === "next").map((c) => `- [ ] \`${c.cmd}\` — ${c.desc}`);
    const md = [
      `# DevOps Learning Snapshot (${todayISO()})`,
      ``,
      `- Roadmap Progress: **${p.done} / ${p.total} (${p.pct}%)**`,
      `- Latest Quiz Score: **${DATA.metrics.latestQuizLabel}** (${DATA.metrics.latestQuizNote})`,
      ``,
      `## Daily Learning Percentage`,
      ...dailyLines,
      ``,
      `## Completed / Learned Commands`,
      ...learned,
      ``,
      `## Needs Review`,
      ...review,
      ``,
      `## Up Next`,
      ...next
    ].join("\n");

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(md).then(
        () => showToast("Markdown snapshot copied to clipboard"),
        () => downloadText("learning-snapshot.md", md)
      );
    } else {
      downloadText("learning-snapshot.md", md);
    }
  }

  function downloadText(filename, content) {
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Downloaded " + filename);
  }

  function wireEvents() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.addEventListener("click", (e) => {
      const jump = e.target.closest("[data-jump]");
      if (jump) {
        switchTab(jump.dataset.jump);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        catalogCat = catBtn.dataset.cat;
        renderCatalog();
      }
    });

    const promoDailyBtn = document.getElementById("promo-daily-btn");
    if (promoDailyBtn) {
      promoDailyBtn.addEventListener("click", () => {
        switchTab("overview");
        const el = document.getElementById("daily-section");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    const footerDaily = document.getElementById("footer-daily-jump");
    if (footerDaily) {
      footerDaily.addEventListener("click", () => {
        switchTab("overview");
        const el = document.getElementById("daily-section");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    const footerPrint = document.getElementById("footer-print-btn");
    if (footerPrint) {
      footerPrint.addEventListener("click", () => {
        switchTab("portfolio");
        setTimeout(() => window.print(), 100);
      });
    }

    const footerExport = document.getElementById("footer-export-btn");
    if (footerExport) {
      footerExport.addEventListener("click", exportMarkdown);
    }

    document.getElementById("btn-theme").addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      saveState();
      applyTheme();
    });

    document.getElementById("btn-export-md").addEventListener("click", exportMarkdown);
    document.getElementById("btn-print-resume").addEventListener("click", () => window.print());

    const quickSearchBtn = document.getElementById("btn-quick-search");
    if (quickSearchBtn) {
      quickSearchBtn.addEventListener("click", () => {
        switchTab("commands");
        setTimeout(() => document.getElementById("cmd-search").focus(), 40);
      });
    }

    const floatingLogBtn = document.getElementById("btn-floating-log");
    if (floatingLogBtn) {
      floatingLogBtn.addEventListener("click", () => {
        switchTab("tracker");
        const el = document.getElementById("log-session-card");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    const heroToggleBtn = document.getElementById("btn-hero-toggle");
    const heroTerminal = document.getElementById("hero-terminal");
    const heroToggleIcon = document.getElementById("hero-toggle-icon");
    const heroPhoto = document.getElementById("hero-photo");
    if (heroPhoto) {
      heroPhoto.addEventListener("error", () => {
        heroPhoto.style.display = "none";
        if (heroTerminal) heroTerminal.hidden = false;
        if (heroToggleIcon) heroToggleIcon.textContent = ">_";
      });
    }
    if (heroToggleBtn && heroTerminal) {
      heroToggleBtn.addEventListener("click", () => {
        const showTerm = heroTerminal.hidden;
        heroTerminal.hidden = !showTerm;
        heroToggleBtn.setAttribute("aria-pressed", String(showTerm));
        if (heroToggleIcon) heroToggleIcon.textContent = showTerm ? "▶" : "||";
      });
    }

    document.getElementById("roadmap-container").addEventListener("click", (e) => {
      const toggle = e.target.closest("[data-toggle-stage]");
      if (toggle) {
        const sid = toggle.dataset.toggleStage;
        state.openStages[sid] = !state.openStages[sid];
        saveState();
        renderRoadmap();
      }
    });

    document.getElementById("roadmap-container").addEventListener("change", (e) => {
      const cb = e.target.closest("[data-task-id]");
      if (!cb) return;
      state.tasks[cb.dataset.taskId] = cb.checked;
      if (cb.checked) {
        state.taskDates[cb.dataset.taskId] = todayISO();
      } else {
        delete state.taskDates[cb.dataset.taskId];
      }
      saveState();
      renderRoadmap();
      renderStats();
    });

    document.getElementById("daily-goal-input").addEventListener("change", (e) => {
      const val = Math.max(1, Math.min(50, Math.round(Number(e.target.value) || 10)));
      state.dailyGoal = val;
      e.target.value = String(val);
      saveState();
      renderDailyProgress();
    });

    document.getElementById("btn-expand-all").addEventListener("click", () => {
      const allOpen = DATA.roadmap.every((s) => state.openStages[s.id]);
      DATA.roadmap.forEach((s) => {
        state.openStages[s.id] = !allOpen;
      });
      saveState();
      renderRoadmap();
    });

    document.getElementById("btn-reset-data").addEventListener("click", () => {
      state = structuredClone(defaultState);
      saveState();
      applyTheme();
      renderOverview();
      renderRoadmap();
      renderCommands();
      showToast("Saved browser state reset to defaults");
    });

    document.getElementById("log-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const date = document.getElementById("log-date").value;
      const title = document.getElementById("log-title").value.trim();
      const score = document.getElementById("log-score").value.trim();
      const learnedCountRaw = document.getElementById("log-learned-count").value.trim();
      const learnedCount = learnedCountRaw === "" ? 0 : Math.max(0, Number(learnedCountRaw) || 0);
      const summary = document.getElementById("log-summary").value.trim();
      if (!date || !title || !summary) return;
      state.logs.unshift({ date, title, score, learnedCount, summary });
      saveState();
      e.target.reset();
      document.getElementById("log-date").value = todayISO();
      renderLogsInto("tracker-logs");
      renderLogsInto("overview-logs", 3);
      renderDailyProgress();
      showToast("Session check-in saved");
    });

    document.getElementById("cmd-search").addEventListener("input", (e) => {
      cmdSearch = e.target.value;
      renderCommands();
    });

    document.getElementById("cmd-filters").addEventListener("click", (e) => {
      const pill = e.target.closest("[data-filter]");
      if (!pill) return;
      cmdFilter = pill.dataset.filter;
      document.querySelectorAll("#cmd-filters .pill-btn").forEach((b) => {
        b.classList.toggle("active", b === pill);
      });
      renderCommands();
    });

    document.getElementById("cmd-grid").addEventListener("click", (e) => {
      const cycle = e.target.closest("[data-cycle-cmd]");
      if (cycle) {
        const id = cycle.dataset.cycleCmd;
        const cmdObj = DATA.commands.find((c) => c.id === id);
        if (!cmdObj) return;
        const order = ["learned", "review", "next"];
        const cur = getCmdStatus(cmdObj);
        const nxt = order[(order.indexOf(cur) + 1) % order.length];
        state.commandStatus[id] = nxt;
        if (nxt === "learned") {
          state.commandDates[id] = todayISO();
        } else {
          state.commandDates[id] = null;
        }
        saveState();
        renderCommands();
        renderStats();
        showToast(`Marked "${cmdObj.cmd}" as ${statusMeta(nxt).label}`);
        return;
      }

      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        const text = copyBtn.dataset.copy;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
            () => showToast(`Copied: ${text}`),
            () => showToast(text)
          );
        } else {
          showToast(text);
        }
      }
    });

    document.getElementById("quiz-container").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qid]");
      if (!btn) return;
      const qid = btn.dataset.qid;
      const oidx = Number(btn.dataset.oidx);
      quizAnswers[qid] = oidx;
      const q = DATA.quizQuestions.find((item) => item.id === qid);
      if (q && oidx === q.answer && q.reviewId) {
        state.commandStatus[q.reviewId] = "learned";
        state.commandDates[q.reviewId] = todayISO();
        saveState();
        renderCommands();
        renderStats();
      }
      renderQuiz();
    });

    document.getElementById("btn-reset-quiz").addEventListener("click", () => {
      quizAnswers = {};
      renderQuiz();
    });
  }

  document.getElementById("log-date").value = todayISO();
  applyTheme();
  renderOverview();
  renderRoadmap();
  renderCommands();
  renderQuiz();
  renderPortfolio();
  wireEvents();
})();
