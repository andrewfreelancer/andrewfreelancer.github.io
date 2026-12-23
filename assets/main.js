(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector(".theme-toggle");
  const notice = document.querySelector(".privacy-notice");
  const closeNotice = document.querySelector(".privacy-close");
  const openNotice = document.querySelector(".privacy-open");
  const navGroups = document.querySelectorAll(".navigation .nav-group");

  function closeOtherMenus(target) {
    navGroups.forEach((group) => {
      if (!group.contains(target)) group.open = false;
    });
  }

  document.addEventListener("click", (event) => closeOtherMenus(event.target));
  document.addEventListener("focusin", (event) => closeOtherMenus(event.target));
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    navGroups.forEach((group) => {
      if (group.open && group.contains(event.target)) {
        group.open = false;
        group.querySelector("summary").focus();
      }
    });
  });

  function readPreference(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.warn("Browser preferences could not be read.", error);
      return null;
    }
  }

  function savePreference(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.warn("Browser preferences could not be saved.", error);
    }
  }

  const savedTheme = readPreference("andrew-theme");
  let automaticTheme = savedTheme !== "light" && savedTheme !== "dark";
  let themeTimer;

  function updateAutomaticTheme() {
    const now = new Date();
    const hour = now.getHours();
    root.dataset.theme = hour >= 7 && hour < 19 ? "light" : "dark";

    const nextChange = new Date(now);
    nextChange.setHours(hour < 7 ? 7 : hour < 19 ? 19 : 31, 0, 0, 0);
    clearTimeout(themeTimer);
    themeTimer = setTimeout(updateAutomaticTheme, nextChange - now);
  }

  if (automaticTheme) {
    updateAutomaticTheme();
  } else {
    root.dataset.theme = savedTheme;
  }

  document.addEventListener("visibilitychange", () => {
    if (automaticTheme && !document.hidden) updateAutomaticTheme();
  });

  themeButton.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    automaticTheme = false;
    clearTimeout(themeTimer);
    root.dataset.theme = nextTheme;
    savePreference("andrew-theme", nextTheme);
  });

  if (readPreference("andrew-privacy-notice") !== "seen") {
    notice.hidden = false;
  }

  closeNotice.addEventListener("click", () => {
    notice.hidden = true;
    savePreference("andrew-privacy-notice", "seen");
  });

  openNotice.addEventListener("click", () => {
    notice.hidden = false;
    closeNotice.focus();
  });

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function typeText(element) {
    if (reducedMotion.matches) return;

    const text = element.textContent;
    const accessibleText = document.createElement("span");
    accessibleText.className = "sr-only";
    accessibleText.textContent = text;

    const visualText = document.createElement("span");
    visualText.setAttribute("aria-hidden", "true");
    const characters = Array.from(text, (character) => {
      const span = document.createElement("span");
      span.className = "typewriter-char";
      span.textContent = character;
      visualText.append(span);
      return span;
    });
    element.replaceChildren(accessibleText, visualText);

    let index = 0;
    function revealNext() {
      if (reducedMotion.matches || index >= characters.length) {
        element.textContent = text;
        return;
      }
      characters[index].classList.add("is-visible");
      index += 1;
      setTimeout(revealNext, 18 + Math.random() * 32);
    }
    revealNext();
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          typeText(entry.target);
        }
      });
    }, { threshold: 0.2 });
    document.querySelectorAll("[data-typewriter]").forEach((element) => observer.observe(element));
  }

  document.querySelector(".year").textContent = new Date().getFullYear();
})();
