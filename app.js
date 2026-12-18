(function () {
  const { companies, questions } = window.PREP_PULSE_DATA;

  const state = {
    companyQuery: "",
    roleQuery: "",
    category: "all",
    difficulty: "all",
    activeTab: "questions",
    expandAll: false,
    bookmarks: loadBookmarks()
  };

  const els = {
    quickStats: document.getElementById("quickStats"),
    companyInput: document.getElementById("companyInput"),
    roleInput: document.getElementById("roleInput"),
    companySuggestions: document.getElementById("companySuggestions"),
    roleSuggestions: document.getElementById("roleSuggestions"),
    categorySelect: document.getElementById("categorySelect"),
    difficultySelect: document.getElementById("difficultySelect"),
    popularChips: document.getElementById("popularChips"),
    companyIntelPanel: document.getElementById("companyIntelPanel"),
    resultSummary: document.getElementById("resultSummary"),
    toggleAllAnswersBtn: document.getElementById("toggleAllAnswersBtn"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    tabs: Array.from(document.querySelectorAll(".tab")),
    tabContent: document.getElementById("tabContent"),
    bookmarkCount: document.getElementById("bookmarkCount")
  };

  function loadBookmarks() {
    try {
      const raw = localStorage.getItem("preppulse_bookmarks");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveBookmarks() {
    try {
      localStorage.setItem("preppulse_bookmarks", JSON.stringify(state.bookmarks));
    } catch {
      // Ignore storage quota errors in restricted embeds
    }
  }

  function initSuggestionsAndStats() {
    const uniqueRoles = Array.from(
      new Set(questions.flatMap((q) => q.roles))
    ).sort();

    els.companySuggestions.innerHTML = companies
      .map((c) => `<option value="${escapeHtml(c.name)}"></option>`)
      .join("");

    els.roleSuggestions.innerHTML = uniqueRoles
      .map((r) => `<option value="${escapeHtml(r)}"></option>`)
      .join("");

    els.quickStats.innerHTML = `
      <div class="stat-pill"><strong>${companies.length}</strong><span>Companies</span></div>
      <div class="stat-pill"><strong>${questions.length}</strong><span>Curated Prompts</span></div>
      <div class="stat-pill"><strong>${uniqueRoles.length}</strong><span>Roles</span></div>
    `;

    const quickPresets = [
      { label: "Google • SWE", company: "Google", role: "Software Engineer" },
      { label: "Amazon • Behavioral", company: "Amazon", role: "" },
      { label: "Stripe • Backend", company: "Stripe", role: "Backend Engineer" },
      { label: "Netflix • Systems", company: "Netflix", role: "Software Engineer" },
      { label: "Product Manager", company: "", role: "Product Manager" }
    ];

    els.popularChips.innerHTML =
      `<span class="chip-label">Quick Jump:</span>` +
      quickPresets
        .map(
          (p, idx) =>
            `<button type="button" class="chip" data-preset="${idx}">${escapeHtml(p.label)}</button>`
        )
        .join("");

    els.popularChips.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-preset]");
      if (!btn) return;
      const preset = quickPresets[Number(btn.dataset.preset)];
      state.companyQuery = preset.company;
      state.roleQuery = preset.role;
      els.companyInput.value = preset.company;
      els.roleInput.value = preset.role;
      render();
    });
  }

  function resolveMatchedCompany() {
    const q = state.companyQuery.trim().toLowerCase();
    if (!q) return null;
    return (
      companies.find((c) => c.name.toLowerCase() === q) ||
      companies.find((c) => c.name.toLowerCase().includes(q)) ||
      null
    );
  }

  function getFilteredQuestions() {
    const cQuery = state.companyQuery.trim().toLowerCase();
    const rQuery = state.roleQuery.trim().toLowerCase();

    return questions.filter((item) => {
      if (state.activeTab === "bookmarked" && !state.bookmarks.includes(item.id)) {
        return false;
      }

      if (cQuery && !item.companyName.toLowerCase().includes(cQuery)) {
        return false;
      }

      if (rQuery) {
        const roleMatch = item.roles.some((r) => r.toLowerCase().includes(rQuery));
        if (!roleMatch) return false;
      }

      if (state.category !== "all" && item.category !== state.category) {
        return false;
      }

      if (state.difficulty !== "all" && item.difficulty !== state.difficulty) {
        return false;
      }

      return true;
    });
  }

  function renderCompanyIntel(company) {
    if (!company) {
      const companyCards = companies
        .map(
          (c) => `
          <button type="button" class="chip" data-select-company="${escapeHtml(c.name)}">
            ${escapeHtml(c.name)}
          </button>`
        )
        .join("");

      els.companyIntelPanel.innerHTML = `
        <div class="intel-header">
          <div class="company-avatar">IP</div>
          <div class="intel-title">
            <h2>Company Intelligence</h2>
            <div class="intel-meta">Select or search a company to view briefing</div>
          </div>
        </div>
        <p style="font-size:0.9rem;color:var(--text-muted);margin:0.5rem 0 0.9rem;">
          Explore mission statements, engineering stacks, recent strategic priorities, and interview loop structures without signing in.
        </p>
        <div class="intel-section">
          <h3>Available Company Profiles</h3>
          <div class="tag-list" id="intelCompanySelector">${companyCards}</div>
        </div>
      `;

      const selector = document.getElementById("intelCompanySelector");
      if (selector) {
        selector.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-select-company]");
          if (!btn) return;
          state.companyQuery = btn.dataset.selectCompany;
          els.companyInput.value = state.companyQuery;
          render();
        });
      }
      return;
    }

    const initials = company.name.slice(0, 2).toUpperCase();
    els.companyIntelPanel.innerHTML = `
      <div class="intel-header">
        <div class="company-avatar">${escapeHtml(initials)}</div>
        <div class="intel-title">
          <h2>${escapeHtml(company.name)}</h2>
          <div class="intel-meta">${escapeHtml(company.industry)}</div>
        </div>
      </div>
      <div class="intel-meta"><strong>HQ:</strong> ${escapeHtml(company.hq)} • <strong>Scale:</strong> ${escapeHtml(company.size)}</div>

      <div class="intel-section">
        <h3>Mission</h3>
        <p style="margin:0;font-size:0.9rem;">${escapeHtml(company.mission)}</p>
      </div>

      <div class="intel-section">
        <h3>Core Culture & Values</h3>
        <ul class="intel-list">
          ${company.cultureValues.map((v) => `<li>${escapeHtml(v)}</li>`).join("")}
        </ul>
      </div>

      <div class="intel-section">
        <h3>Recent Strategic Focus</h3>
        <ul class="intel-list">
          ${company.recentFocus.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
        </ul>
      </div>

      <div class="intel-section">
        <h3>Core Tech Stack</h3>
        <div class="tag-list">
          ${company.techStack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>
    `;
  }

  function renderProcessTab(company) {
    const targets = company ? [company] : companies;
    els.tabContent.innerHTML = targets
      .map(
        (c) => `
        <article class="process-card">
          <h3 style="margin:0 0 0.5rem;">${escapeHtml(c.name)} — Interview Loop & Preparation Playbook</h3>
          <h4 style="margin:0.75rem 0 0.35rem;font-size:0.85rem;color:var(--text-muted);text-transform:uppercase;">Typical Stages</h4>
          <ol class="intel-list">
            ${c.interviewLoop.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
          </ol>
          <h4 style="margin:0.85rem 0 0.35rem;font-size:0.85rem;color:var(--text-muted);text-transform:uppercase;">High-Signal Interview Tips</h4>
          <ul class="intel-list">
            ${c.prepTips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  function renderQuestionsList(filtered) {
    if (filtered.length === 0) {
      els.tabContent.innerHTML = `
        <div class="empty-state">
          <strong>No matching interview prompts found.</strong>
          <p>Try broadening your company or role search, or click Reset to view all prompts.</p>
        </div>
      `;
      return;
    }

    els.tabContent.innerHTML = filtered
      .map((item) => {
        const isSaved = state.bookmarks.includes(item.id);
        const diffClass =
          item.difficulty === "Easy"
            ? "badge-easy"
            : item.difficulty === "Hard"
            ? "badge-hard"
            : "badge-medium";

        return `
        <article class="question-card" data-qid="${escapeHtml(item.id)}">
          <div class="q-top">
            <div class="badges">
              <span class="badge badge-company">${escapeHtml(item.companyName)}</span>
              <span class="badge ${diffClass}">${escapeHtml(item.difficulty)}</span>
              <span class="tag">${escapeHtml(item.categoryLabel)}</span>
              ${item.roles
                .map((r) => `<span class="badge badge-role">${escapeHtml(r)}</span>`)
                .join("")}
            </div>
            <button type="button" class="bookmark-btn ${isSaved ? "saved" : ""}" data-bookmark="${escapeHtml(item.id)}">
              ${isSaved ? "★ Saved" : "☆ Save"}
            </button>
          </div>
          <h3 class="q-title">${escapeHtml(item.question)}</h3>
          <button type="button" class="guide-toggle" data-toggle-guide="${escapeHtml(item.id)}">
            ${state.expandAll ? "Hide Structured Approach" : "View Structured Approach & Signals"}
          </button>
          <div class="guide-box" id="guide-${escapeHtml(item.id)}" ${state.expandAll ? "" : "hidden"}>
            <p><strong>Recommended Approach:</strong> ${escapeHtml(item.approach)}</p>
            <p><strong>What Interviewers Look For:</strong> ${escapeHtml(item.keySignals.join(" • "))}</p>
          </div>
        </article>`;
      })
      .join("");
  }

  function render() {
    els.bookmarkCount.textContent = String(state.bookmarks.length);

    els.tabs.forEach((tab) => {
      const active = tab.dataset.tab === state.activeTab;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });

    const matchedCompany = resolveMatchedCompany();
    renderCompanyIntel(matchedCompany);

    const filtered = getFilteredQuestions();
    const scopeParts = [];
    if (state.companyQuery.trim()) scopeParts.push(`company "${state.companyQuery.trim()}"`);
    if (state.roleQuery.trim()) scopeParts.push(`role "${state.roleQuery.trim()}"`);

    els.resultSummary.textContent =
      state.activeTab === "process"
        ? matchedCompany
          ? `Interview loop & tips for ${matchedCompany.name}`
          : `Interview loops & tips across ${companies.length} companies`
        : `Showing ${filtered.length} question${filtered.length === 1 ? "" : "s"}${
            scopeParts.length ? " matching " + scopeParts.join(" and ") : ""
          }`;

    els.toggleAllAnswersBtn.textContent = state.expandAll
      ? "Collapse All Guides"
      : "Expand All Guides";

    if (state.activeTab === "process") {
      renderProcessTab(matchedCompany);
    } else {
      renderQuestionsList(filtered);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function bindEvents() {
    els.companyInput.addEventListener("input", (e) => {
      state.companyQuery = e.target.value;
      render();
    });

    els.roleInput.addEventListener("input", (e) => {
      state.roleQuery = e.target.value;
      render();
    });

    els.categorySelect.addEventListener("change", (e) => {
      state.category = e.target.value;
      render();
    });

    els.difficultySelect.addEventListener("change", (e) => {
      state.difficulty = e.target.value;
      render();
    });

    els.toggleAllAnswersBtn.addEventListener("click", () => {
      state.expandAll = !state.expandAll;
      render();
    });

    els.resetFiltersBtn.addEventListener("click", () => {
      state.companyQuery = "";
      state.roleQuery = "";
      state.category = "all";
      state.difficulty = "all";
      state.activeTab = "questions";
      state.expandAll = false;
      els.companyInput.value = "";
      els.roleInput.value = "";
      els.categorySelect.value = "all";
      els.difficultySelect.value = "all";
      render();
    });

    els.tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.activeTab = tab.dataset.tab;
        render();
      });
    });

    els.tabContent.addEventListener("click", (e) => {
      const toggleBtn = e.target.closest("[data-toggle-guide]");
      if (toggleBtn) {
        const id = toggleBtn.dataset.toggleGuide;
        const box = document.getElementById(`guide-${id}`);
        if (box) {
          const isHidden = box.hasAttribute("hidden");
          if (isHidden) {
            box.removeAttribute("hidden");
            toggleBtn.textContent = "Hide Structured Approach";
          } else {
            box.setAttribute("hidden", "");
            toggleBtn.textContent = "View Structured Approach & Signals";
          }
        }
        return;
      }

      const bookmarkBtn = e.target.closest("[data-bookmark]");
      if (bookmarkBtn) {
        const id = bookmarkBtn.dataset.bookmark;
        if (state.bookmarks.includes(id)) {
          state.bookmarks = state.bookmarks.filter((b) => b !== id);
        } else {
          state.bookmarks.push(id);
        }
        saveBookmarks();
        render();
      }
    });
  }

  initSuggestionsAndStats();
  bindEvents();
  render();
})();
