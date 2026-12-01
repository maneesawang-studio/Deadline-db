(() => {
  const storageKey = "deadline-theme";
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function updateLogoImages(theme) {
    document.querySelectorAll(".logo img").forEach((logo) => {
      logo.src =
        theme === "dark" ? "assets/Deadline-white.png" : "assets/Deadline-black.png";
    });
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    if (themeColor) themeColor.content = theme === "dark" ? "#080808" : "#f2f2f6";
    updateLogoImages(theme);
  }

  function getTheme() {
    return document.documentElement.dataset.theme || "light";
  }

  function setTheme(theme) {
    if (theme !== "light" && theme !== "dark") {
      throw new TypeError(`Unsupported theme: ${theme}`);
    }

    applyTheme(theme);
    try {
      localStorage.setItem(storageKey, theme);
    } catch (error) {
      console.warn("Browser storage is unavailable; the theme preference may not persist.", error);
    }
  }

  let initialTheme = "light";
  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === "light" || savedTheme === "dark") initialTheme = savedTheme;
  } catch (error) {
    console.warn("Browser storage is unavailable; using the light theme until one is selected.", error);
  }

  applyTheme(initialTheme);
  document.addEventListener(
    "DOMContentLoaded",
    () => updateLogoImages(getTheme()),
    { once: true },
  );
  window.DeadlineTheme = { getTheme, setTheme };
})();
