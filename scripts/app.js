/* ==========================================================================
   WalletLens Changelog — Declarative Renderer
   Zero dependencies, strict DOM safety (textContent only), easily extensible.
   ========================================================================== */
(function () {
  "use strict";

  const CONTENT = window.WALLETLENS_CONTENT;
  if (!CONTENT || !CONTENT.locales || !Array.isArray(CONTENT.supportedLocales)) {
    return;
  }

  const META = CONTENT.meta || {};
  const DEFAULT_LOCALE = "en";
  const SUPPORTED_CODES = CONTENT.supportedLocales.map((locale) => locale.code);

  const DOM = {
    langSelect: document.getElementById("lang-select"),
    metaDescription: document.querySelector('meta[name="description"]'),
    heroTitle: document.getElementById("hero-title"),
    historyHeading: document.getElementById("history-heading"),
    historyIntro: document.getElementById("history-intro"),
    releasesRoot: document.getElementById("releases-root"),
    coreHeading: document.getElementById("core-heading"),
    coreIntro: document.getElementById("core-intro"),
    coreRoot: document.getElementById("core-root"),
    requirementsNote: document.getElementById("requirements-note"),
    linkPrivacy: document.getElementById("link-privacy"),
    linkTerms: document.getElementById("link-terms"),
    linkSupport: document.getElementById("link-support"),
    footerCopy: document.getElementById("footer-copy")
  };

  /**
   * Normalizes a BCP-47 locale tag (e.g. "ru-RU", "en_US") to a supported base code.
   */
  function normalizeLocale(raw) {
    if (!raw || typeof raw !== "string") return null;
    const base = raw.trim().toLowerCase().split(/[-_]/)[0];
    return SUPPORTED_CODES.includes(base) ? base : null;
  }

  /**
   * Resolves the initial locale from `?lang=`, browser preferences, or fallback.
   */
  function detectInitialLocale() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = normalizeLocale(params.get("lang"));
    if (fromQuery) return fromQuery;

    const browserLangs =
      Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language];

    for (const lang of browserLangs) {
      const match = normalizeLocale(lang);
      if (match) return match;
    }

    return DEFAULT_LOCALE;
  }

  /**
   * Substitutes `{token}` placeholders using a token dictionary.
   */
  function interpolate(template, tokens) {
    if (typeof template !== "string") return "";
    return template.replace(/\{(\w+)\}/g, (match, key) =>
      Object.prototype.hasOwnProperty.call(tokens, key) ? String(tokens[key]) : match
    );
  }

  /**
   * Creates a standard Apple-style bullet list of plain-text items.
   */
  function createBulletList(items) {
    const ul = document.createElement("ul");
    ul.className = "bullet-list";

    items.forEach((text) => {
      const li = document.createElement("li");
      const p = document.createElement("p");
      p.textContent = text;
      li.appendChild(p);
      ul.appendChild(li);
    });

    return ul;
  }

  /**
   * Builds one audience group inside a release (plain-text label + bullet list).
   */
  function createReleaseGroup(group, audiences) {
    const wrapper = document.createElement("div");
    wrapper.className = "release-group";

    const labelText =
      group.title || (group.audience && audiences && audiences[group.audience]) || "";

    if (labelText) {
      const label = document.createElement("p");
      label.className = "group-label";
      label.textContent = labelText;
      wrapper.appendChild(label);
    }

    if (Array.isArray(group.items) && group.items.length > 0) {
      wrapper.appendChild(createBulletList(group.items));
    }

    return wrapper;
  }

  /**
   * Builds a semantic `<article>` for a single app release.
   */
  function createReleaseArticle(release, audiences) {
    const article = document.createElement("article");
    article.className = "subhead";

    const header = document.createElement("header");
    header.className = "release-header";

    const heading = document.createElement("h3");
    heading.className = "release-heading";
    heading.textContent =
      release.heading || `${META.appName || "WalletLens"} ${release.version || ""}`.trim();
    header.appendChild(heading);

    if (release.date) {
      const dateEl = document.createElement("time");
      dateEl.className = "release-date";
      if (release.isoDate) {
        dateEl.setAttribute("datetime", release.isoDate);
      }
      dateEl.textContent = release.date;
      header.appendChild(dateEl);
    }

    article.appendChild(header);

    (release.groups || []).forEach((group) => {
      article.appendChild(createReleaseGroup(group, audiences));
    });

    if (release.footnote) {
      const footnote = document.createElement("p");
      footnote.className = "release-footnote";
      footnote.textContent = release.footnote;
      article.appendChild(footnote);
    }

    return article;
  }

  /**
   * Builds a single Core Features list item (bold lead-in + body copy, no badges).
   */
  function createCoreFeatureItem(feature) {
    const li = document.createElement("li");
    const p = document.createElement("p");

    if (feature.lead) {
      const lead = document.createElement("strong");
      lead.className = "core-lead";
      lead.textContent = `${feature.lead} `;
      p.appendChild(lead);
    }

    p.appendChild(document.createTextNode(feature.text || ""));
    li.appendChild(p);
    return li;
  }

  /**
   * Applies static metadata links once on boot.
   */
  function applyMetaLinks() {
    const links = META.links || {};
    if (links.privacy && DOM.linkPrivacy) DOM.linkPrivacy.href = links.privacy;
    if (links.terms && DOM.linkTerms) DOM.linkTerms.href = links.terms;
    if (links.support && DOM.linkSupport) DOM.linkSupport.href = links.support;
  }

  /**
   * Renders the full page for the given locale code.
   */
  function renderLocale(code) {
    const data = CONTENT.locales[code] || CONTENT.locales[DEFAULT_LOCALE];
    const templateTokens = {
      appName: META.appName || "WalletLens",
      version: META.latestVersion || "",
      minIOS: META.minIOS || "17",
      minIPadOS: META.minIPadOS || "17",
      year: META.copyrightYear || "2026",
      company: META.company || "Myoka Software"
    };

    document.documentElement.lang = code;
    document.title = data.pageTitle;
    if (DOM.metaDescription && data.metaDescription) {
      DOM.metaDescription.setAttribute("content", interpolate(data.metaDescription, templateTokens));
    }

    if (DOM.langSelect) {
      DOM.langSelect.value = code;
      DOM.langSelect.setAttribute("aria-label", data.languageLabel);
    }

    DOM.heroTitle.textContent = data.heroTitle;

    // Version History section
    DOM.historyHeading.textContent = data.history.title;
    DOM.historyIntro.textContent = interpolate(data.history.intro, templateTokens);

    const releasesFragment = document.createDocumentFragment();
    (data.releases || []).forEach((release) => {
      releasesFragment.appendChild(createReleaseArticle(release, data.audiences));
    });
    DOM.releasesRoot.replaceChildren(releasesFragment);

    // Core Features section
    DOM.coreHeading.textContent = data.core.title;
    DOM.coreIntro.textContent = data.core.intro;

    const coreFragment = document.createDocumentFragment();
    (data.core.items || []).forEach((feature) => {
      coreFragment.appendChild(createCoreFeatureItem(feature));
    });
    DOM.coreRoot.replaceChildren(coreFragment);

    // Apple-style system requirements & legal disclaimer
    DOM.requirementsNote.textContent = interpolate(data.requirements, templateTokens);

    // Footer
    DOM.linkPrivacy.textContent = data.footer.privacy;
    DOM.linkTerms.textContent = data.footer.terms;
    DOM.linkSupport.textContent = data.footer.support;
    DOM.footerCopy.textContent =
      data.footer.copyright || `© ${templateTokens.year} ${templateTokens.company}`;
  }

  /**
   * Syncs `?lang=` in the address bar without creating extra browser history entries.
   */
  function syncUrlLocale(code) {
    if (!window.history || typeof window.history.replaceState !== "function") return;
    const url = new URL(window.location.href);
    url.searchParams.set("lang", code);
    window.history.replaceState(null, "", url.toString());
  }

  /**
   * Populates the language picker and binds change events.
   */
  function initLanguagePicker() {
    if (!DOM.langSelect) return;

    const optionsFragment = document.createDocumentFragment();
    CONTENT.supportedLocales.forEach((locale) => {
      const option = document.createElement("option");
      option.value = locale.code;
      option.textContent = locale.label;
      optionsFragment.appendChild(option);
    });
    DOM.langSelect.replaceChildren(optionsFragment);

    DOM.langSelect.addEventListener("change", (event) => {
      const nextLocale = normalizeLocale(event.target.value) || DEFAULT_LOCALE;
      renderLocale(nextLocale);
      syncUrlLocale(nextLocale);
    });
  }

  function boot() {
    applyMetaLinks();
    initLanguagePicker();
    renderLocale(detectInitialLocale());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
