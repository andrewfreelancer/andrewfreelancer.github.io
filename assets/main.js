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

  document.querySelector(".year").textContent = new Date().getFullYear();
})();
