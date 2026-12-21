(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector(".theme-toggle");
  const notice = document.querySelector(".privacy-notice");
  const closeNotice = document.querySelector(".privacy-close");
  const openNotice = document.querySelector(".privacy-open");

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
  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
  }

  themeButton.addEventListener("click", () => {
    const currentTheme = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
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
