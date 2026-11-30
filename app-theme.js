(() => {
  const root = document.documentElement;
  const storage = globalThis.chrome?.storage?.local;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const themeTrigger = document.getElementById("theme-trigger");
  const themeMenu = document.getElementById("theme-menu");
  const themeIcon = document.getElementById("theme-icon");
  let mode = "light";

  const icons = {
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    dark: '<path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>',
    system: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>'
  };

  function applyTheme() {
    const dark = mode === "dark" || (mode === "system" && systemTheme.matches);
    root.dataset.theme = dark ? "dark" : "light";
    if (themeIcon) {
      themeIcon.innerHTML = icons[mode === "system" ? "system" : dark ? "dark" : "light"];
    }
    document.querySelectorAll(".theme-option").forEach((option) => {
      option.setAttribute("aria-checked", String(option.dataset.mode === mode));
    });
  }

  async function save(values) {
    try {
      await storage?.set?.(values);
    } catch (error) {
      console.error("Unable to save appearance preference.", error);
    }
  }

  if (storage?.get) {
    storage.get(["uiThemeMode", "uiAccent"]).then((saved) => {
      mode = ["light", "dark", "system"].includes(saved.uiThemeMode)
        ? saved.uiThemeMode
        : "light";
      const accent = /^#[\da-f]{6}$/i.test(saved.uiAccent || "")
        ? saved.uiAccent
        : "#4D6BFE";
      root.style.setProperty("--accent", accent);
      document.querySelectorAll(".swatch").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.color.toLowerCase() === accent.toLowerCase()));
      });
      applyTheme();
    }).catch((error) => {
      console.error("Unable to load appearance preferences.", error);
      applyTheme();
    });
  } else {
    applyTheme();
  }

  document.querySelectorAll(".swatch").forEach((button) => {
    button.addEventListener("click", () => {
      const accent = button.dataset.color;
      root.style.setProperty("--accent", accent);
      document.querySelectorAll(".swatch").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      save({ uiAccent: accent });
    });
  });

  themeTrigger?.addEventListener("click", () => {
    themeMenu.hidden = !themeMenu.hidden;
    themeTrigger.setAttribute("aria-expanded", String(!themeMenu.hidden));
  });

  document.querySelectorAll(".theme-option").forEach((option) => {
    option.addEventListener("click", () => {
      mode = option.dataset.mode;
      applyTheme();
      themeMenu.hidden = true;
      themeTrigger?.setAttribute("aria-expanded", "false");
      save({ uiThemeMode: mode });
    });
  });

  document.addEventListener("click", (event) => {
    if (themeMenu && !event.target.closest(".theme-control")) {
      themeMenu.hidden = true;
      themeTrigger?.setAttribute("aria-expanded", "false");
    }
  });

  systemTheme.addEventListener?.("change", () => {
    if (mode === "system") applyTheme();
  });
})();
