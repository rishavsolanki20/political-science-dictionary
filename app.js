(() => {
  "use strict";

  const DATA_URL = "data/terms.json";
  const THEME_STORAGE_KEY = "psd-theme";
  const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const state = {
    terms: [],
    searchQuery: "",
    selectedCategory: "all",
    selectedLetter: "all",
    selectedSlug: null,
  };

  const els = {
    termCount: document.getElementById("term-count"),
    themeToggle: document.getElementById("theme-toggle"),
    themeIcon: document.getElementById("theme-icon"),
    themeLabel: document.getElementById("theme-label"),
    searchInput: document.getElementById("search-input"),
    clearSearch: document.getElementById("clear-search"),
    categorySelect: document.getElementById("category-select"),
    azBar: document.getElementById("az-bar"),
    loadFallback: document.getElementById("load-fallback"),
    jsonFileInput: document.getElementById("json-file-input"),
    resultsHeading: document.getElementById("results-heading"),
    resetFiltersInline: document.getElementById("reset-filters-inline"),
    noResults: document.getElementById("no-results"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    termList: document.getElementById("term-list"),
    detailPlaceholder: document.getElementById("detail-placeholder"),
    quickCategories: document.getElementById("quick-categories"),
    detailCard: document.getElementById("detail-card"),
    backToList: document.getElementById("back-to-list"),
    copyLinkBtn: document.getElementById("copy-link-btn"),
    detailCategory: document.getElementById("detail-category"),
    detailTypeBadge: document.getElementById("detail-type-badge"),
    detailTerm: document.getElementById("detail-term"),
    detailFullname: document.getElementById("detail-fullname"),
    detailShort: document.getElementById("detail-short"),
    sectionExplanation: document.getElementById("section-explanation"),
    detailExplanation: document.getElementById("detail-explanation"),
    sectionThinkerIdeas: document.getElementById("section-thinker-ideas"),
    detailThinkerIdeas: document.getElementById("detail-thinker-ideas"),
    sectionThinkerConcepts: document.getElementById("section-thinker-concepts"),
    detailThinkerConcepts: document.getElementById("detail-thinker-concepts"),
    sectionThinkerWorks: document.getElementById("section-thinker-works"),
    detailThinkerWorks: document.getElementById("detail-thinker-works"),
    sectionThinkerContribution: document.getElementById("section-thinker-contribution"),
    detailThinkerContribution: document.getElementById("detail-thinker-contribution"),
    sectionExample: document.getElementById("section-example"),
    detailExample: document.getElementById("detail-example"),
    sectionRelated: document.getElementById("section-related"),
    detailRelated: document.getElementById("detail-related"),
    detailSources: document.getElementById("detail-sources"),
  };

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    els.themeIcon.textContent = isDark ? "☀" : "☾";
    els.themeLabel.textContent = isDark ? "Light" : "Dark";
    els.themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      saved = null;
    }
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));

    els.themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage restrictions
      }
    });
  }

  function toSlug(text) {
    return String(text || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function normalizeTerms(rawData) {
    const items = Array.isArray(rawData) ? rawData : rawData.terms || [];
    return items
      .map((entry) => ({
        slug: toSlug(entry.term),
        entryType: entry.entryType || "concept",
        term: entry.term || "",
        fullName: entry.fullName || "",
        shortDefinition: entry.shortDefinition || "",
        detailedExplanation: entry.detailedExplanation || entry.introduction || "",
        majorIdeas: entry.majorIdeas || "",
        keyConcepts: Array.isArray(entry.keyConcepts) ? entry.keyConcepts : [],
        majorWorks: Array.isArray(entry.majorWorks) ? entry.majorWorks : [],
        contribution: entry.contribution || "",
        example: entry.example || "",
        relatedTerms: Array.isArray(entry.relatedTerms) ? entry.relatedTerms : [],
        category: entry.category || "Uncategorized",
        sources:
          Array.isArray(entry.sources) && entry.sources.length > 0 ? entry.sources : ["To verify"],
      }))
      .filter((entry) => entry.term.length > 0)
      .sort((a, b) => a.term.localeCompare(b.term));
  }

  function appendHighlightedText(parent, text, query) {
    const cleanQuery = query.trim();
    if (!cleanQuery) {
      parent.textContent = text;
      return;
    }
    const lowerText = text.toLowerCase();
    const lowerQuery = cleanQuery.toLowerCase();
    let cursor = 0;

    while (cursor < text.length) {
      const idx = lowerText.indexOf(lowerQuery, cursor);
      if (idx === -1) {
        parent.appendChild(document.createTextNode(text.slice(cursor)));
        break;
      }
      if (idx > cursor) {
        parent.appendChild(document.createTextNode(text.slice(cursor, idx)));
      }
      const mark = document.createElement("mark");
      mark.textContent = text.slice(idx, idx + cleanQuery.length);
      parent.appendChild(mark);
      cursor = idx + cleanQuery.length;
    }
  }

  function getFilteredTerms() {
    const query = state.searchQuery.trim().toLowerCase();
    return state.terms.filter((entry) => {
      if (state.selectedCategory !== "all" && entry.category !== state.selectedCategory) {
        return false;
      }
      if (state.selectedLetter !== "all") {
        const firstLetter = entry.term.charAt(0).toUpperCase();
        if (firstLetter !== state.selectedLetter) {
          return false;
        }
      }
      if (!query) {
        return true;
      }
      const haystack = [
        entry.term,
        entry.fullName,
        entry.shortDefinition,
        entry.detailedExplanation,
        entry.majorIdeas,
        entry.contribution,
        entry.example,
        entry.category,
        entry.keyConcepts.join(" "),
        entry.majorWorks.join(" "),
        entry.relatedTerms.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }

  function hasActiveFilters() {
    return (
      state.searchQuery.trim() !== "" ||
      state.selectedCategory !== "all" ||
      state.selectedLetter !== "all"
    );
  }

  function populateCategories() {
    const counts = new Map();
    state.terms.forEach((t) => {
      counts.set(t.category, (counts.get(t.category) || 0) + 1);
    });
    const categories = Array.from(counts.keys()).sort((a, b) => a.localeCompare(b));

    els.categorySelect.innerHTML = '<option value="all">All Categories</option>';
    els.quickCategories.innerHTML = "";

    categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = `${category} (${counts.get(category)})`;
      els.categorySelect.appendChild(option);

      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "related-chip";
      chip.textContent = `${category} · ${counts.get(category)}`;
      chip.addEventListener("click", () => {
        state.selectedCategory = category;
        els.categorySelect.value = category;
        render();
      });
      els.quickCategories.appendChild(chip);
    });
  }

  function renderAzBar() {
    const availableLetters = new Set(
      state.terms.map((entry) => entry.term.charAt(0).toUpperCase())
    );
    els.azBar.innerHTML = "";

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = `az-btn${state.selectedLetter === "all" ? " active" : ""}`;
    allBtn.textContent = "All";
    allBtn.addEventListener("click", () => {
      state.selectedLetter = "all";
      render();
    });
    els.azBar.appendChild(allBtn);

    ALPHABET.forEach((letter) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `az-btn${state.selectedLetter === letter ? " active" : ""}`;
      btn.textContent = letter;
      btn.disabled = !availableLetters.has(letter);
      btn.addEventListener("click", () => {
        state.selectedLetter = state.selectedLetter === letter ? "all" : letter;
        render();
      });
      els.azBar.appendChild(btn);
    });
  }

  function renderTermList(filtered) {
    els.termList.innerHTML = "";
    const isEmpty = filtered.length === 0;
    els.noResults.classList.toggle("hidden", !isEmpty);
    els.termList.classList.toggle("hidden", isEmpty);

    if (isEmpty) {
      return;
    }

    let currentLetter = "";
    filtered.forEach((entry) => {
      const letter = entry.term.charAt(0).toUpperCase();
      if (letter !== currentLetter) {
        currentLetter = letter;
        const groupHeading = document.createElement("div");
        groupHeading.className = "letter-group-heading";
        groupHeading.textContent = currentLetter;
        els.termList.appendChild(groupHeading);
      }

      const itemBtn = document.createElement("button");
      itemBtn.type = "button";
      itemBtn.role = "listitem";
      itemBtn.className = `term-item${state.selectedSlug === entry.slug ? " active" : ""}`;
      itemBtn.addEventListener("click", () => selectTerm(entry.slug, true));

      const topRow = document.createElement("div");
      topRow.className = "term-item-top";

      const titleSpan = document.createElement("span");
      titleSpan.className = "term-item-title";
      appendHighlightedText(titleSpan, entry.term, state.searchQuery);

      const catSpan = document.createElement("span");
      catSpan.className = "term-item-category";
      catSpan.textContent = entry.category;

      const shortP = document.createElement("p");
      shortP.className = "term-item-short";
      appendHighlightedText(shortP, entry.shortDefinition, state.searchQuery);

      topRow.appendChild(titleSpan);
      topRow.appendChild(catSpan);
      itemBtn.appendChild(topRow);
      itemBtn.appendChild(shortP);
      els.termList.appendChild(itemBtn);
    });
  }

  function renderChipLinks(container, items) {
    container.innerHTML = "";
    items.forEach((itemName) => {
      const itemSlug = toSlug(itemName);
      const match = state.terms.find((t) => t.slug === itemSlug);
      if (match) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "related-chip";
        btn.textContent = match.term;
        btn.addEventListener("click", () => {
          resetFilters(false);
          selectTerm(match.slug, true);
        });
        container.appendChild(btn);
      } else {
        const span = document.createElement("span");
        span.className = "related-chip";
        span.textContent = itemName;
        container.appendChild(span);
      }
    });
  }

  function renderDetail() {
    const entry = state.terms.find((t) => t.slug === state.selectedSlug);
    if (!entry) {
      els.detailPlaceholder.classList.remove("hidden");
      els.detailCard.classList.add("hidden");
      document.body.classList.remove("mobile-detail-open");
      return;
    }

    els.detailPlaceholder.classList.add("hidden");
    els.detailCard.classList.remove("hidden");
    document.body.classList.add("mobile-detail-open");

    const isThinker = entry.entryType === "thinker";
    els.detailTypeBadge.classList.toggle("hidden", !isThinker);
    els.detailCategory.textContent = entry.category;
    els.detailTerm.textContent = entry.term;

    els.detailFullname.classList.toggle("hidden", !entry.fullName);
    els.detailFullname.textContent = entry.fullName;

    els.detailShort.textContent = entry.shortDefinition;

    els.sectionExplanation.classList.toggle("hidden", !entry.detailedExplanation);
    els.sectionExplanation.querySelector("h3").textContent = isThinker
      ? "Introduction"
      : "Detailed Explanation";
    els.detailExplanation.textContent = entry.detailedExplanation;

    els.sectionThinkerIdeas.classList.toggle("hidden", !entry.majorIdeas);
    els.detailThinkerIdeas.textContent = entry.majorIdeas;

    els.sectionThinkerConcepts.classList.toggle("hidden", entry.keyConcepts.length === 0);
    if (entry.keyConcepts.length > 0) {
      renderChipLinks(els.detailThinkerConcepts, entry.keyConcepts);
    }

    els.sectionThinkerWorks.classList.toggle("hidden", entry.majorWorks.length === 0);
    els.detailThinkerWorks.innerHTML = "";
    entry.majorWorks.forEach((work) => {
      const li = document.createElement("li");
      li.textContent = work;
      els.detailThinkerWorks.appendChild(li);
    });

    els.sectionThinkerContribution.classList.toggle("hidden", !entry.contribution);
    els.detailThinkerContribution.textContent = entry.contribution;

    els.sectionExample.classList.toggle("hidden", !entry.example);
    els.detailExample.textContent = entry.example;

    els.sectionRelated.classList.toggle("hidden", entry.relatedTerms.length === 0);
    if (entry.relatedTerms.length > 0) {
      renderChipLinks(els.detailRelated, entry.relatedTerms);
    }

    els.detailSources.innerHTML = "";
    entry.sources.forEach((source) => {
      const li = document.createElement("li");
      li.textContent = source;
      els.detailSources.appendChild(li);
    });
  }

  function selectTerm(slug, updateHash = false) {
    state.selectedSlug = slug;
    if (updateHash) {
      const nextHash = slug ? `#term=${encodeURIComponent(slug)}` : "";
      if (window.location.hash !== nextHash) {
        history.replaceState(null, "", nextHash || window.location.pathname + window.location.search);
      }
    }
    render();
    if (window.innerWidth <= 900) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function resetFilters(shouldRender = true) {
    state.searchQuery = "";
    state.selectedCategory = "all";
    state.selectedLetter = "all";
    els.searchInput.value = "";
    els.categorySelect.value = "all";
    if (shouldRender) {
      render();
    }
  }

  function render() {
    const filtered = getFilteredTerms();
    const activeFilters = hasActiveFilters();

    els.clearSearch.classList.toggle("hidden", state.searchQuery.trim() === "");
    els.resetFiltersInline.classList.toggle("hidden", !activeFilters);
    els.termCount.textContent = `${filtered.length} of ${state.terms.length} terms`;
    els.resultsHeading.textContent = activeFilters
      ? `Matching Terms (${filtered.length})`
      : `A–Z Terms (${filtered.length})`;

    renderAzBar();
    renderTermList(filtered);
    renderDetail();
  }

  function loadData(rawData) {
    state.terms = normalizeTerms(rawData);
    els.loadFallback.classList.add("hidden");
    populateCategories();

    const hashMatch = window.location.hash.match(/^#term=(.+)$/);
    if (hashMatch) {
      const targetSlug = decodeURIComponent(hashMatch[1]);
      if (state.terms.some((t) => t.slug === targetSlug)) {
        state.selectedSlug = targetSlug;
      }
    }
    render();
  }

  async function init() {
    initTheme();

    els.searchInput.addEventListener("input", (event) => {
      state.searchQuery = event.target.value;
      render();
    });

    els.clearSearch.addEventListener("click", () => {
      state.searchQuery = "";
      els.searchInput.value = "";
      els.searchInput.focus();
      render();
    });

    els.categorySelect.addEventListener("change", (event) => {
      state.selectedCategory = event.target.value;
      render();
    });

    els.resetFiltersBtn.addEventListener("click", () => resetFilters(true));
    els.resetFiltersInline.addEventListener("click", () => resetFilters(true));

    els.backToList.addEventListener("click", () => {
      selectTerm(null, true);
    });

    els.copyLinkBtn.addEventListener("click", async () => {
      if (!state.selectedSlug) return;
      const url = `${window.location.origin}${window.location.pathname}#term=${encodeURIComponent(state.selectedSlug)}`;
      try {
        await navigator.clipboard.writeText(url);
        els.copyLinkBtn.textContent = "Copied!";
        setTimeout(() => {
          els.copyLinkBtn.textContent = "Copy link";
        }, 1400);
      } catch {
        els.copyLinkBtn.textContent = "Use URL bar";
        setTimeout(() => {
          els.copyLinkBtn.textContent = "Copy link";
        }, 1400);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "/" &&
        document.activeElement !== els.searchInput &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
      ) {
        event.preventDefault();
        els.searchInput.focus();
      } else if (event.key === "Escape") {
        if (document.body.classList.contains("mobile-detail-open")) {
          selectTerm(null, true);
        } else if (state.searchQuery) {
          state.searchQuery = "";
          els.searchInput.value = "";
          render();
        }
      }
    });

    els.jsonFileInput.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          loadData(parsed);
        } catch {
          els.termCount.textContent = "Invalid JSON file";
        }
      };
      reader.readAsText(file);
    });

    try {
      const response = await fetch(DATA_URL, { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      loadData(data);
    } catch {
      els.termCount.textContent = "0 terms loaded";
      els.loadFallback.classList.remove("hidden");
    }
  }

  init();
})();
