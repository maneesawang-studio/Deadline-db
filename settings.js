const i18n = window.DeadlineI18n;
const signOutButton = document.querySelector("#settings-signout");
const signOutDialog = document.querySelector("#signout-confirmation-dialog");
const signOutMessage = document.querySelector("#signout-confirmation-message");
const accountEmail = document.querySelector("#settings-account-email");
const accountSignIn = document.querySelector("#settings-account-signin");
const menuButton = document.querySelector("#settings-menu-button");
const themeButton = document.querySelector("#settings-theme");
const themeCurrent = document.querySelector("#theme-current");
const languageButton = document.querySelector("#settings-language");
const languageDialog = document.querySelector("#language-dialog");
const languageForm = document.querySelector("#language-form");
const languageSelect = document.querySelector("#language-select");
const languageCurrent = document.querySelector("#language-current");
const languageDialogFeedback = document.querySelector("#language-dialog-feedback");
const cancelLanguageButton = document.querySelector("#cancel-language");
const settingsFeedback = document.querySelector("#settings-feedback");
let currentUser = null;
let feedbackTimer;

function showFeedback(message, state = "success", duration = 3200) {
  clearTimeout(feedbackTimer);
  settingsFeedback.textContent = message;
  settingsFeedback.dataset.state = state;
  settingsFeedback.hidden = !message;
  if (message && duration > 0) {
    feedbackTimer = window.setTimeout(() => {
      settingsFeedback.hidden = true;
      settingsFeedback.textContent = "";
    }, duration);
  }
}

function confirmSignOut() {
  signOutMessage.textContent = i18n.t("sign_out_confirmation");
  signOutDialog.returnValue = "";
  document.body.classList.add("dialog-open");

  const confirmation = new Promise((resolve) => {
    signOutDialog.addEventListener(
      "close",
      () => {
        document.body.classList.remove("dialog-open");
        resolve(signOutDialog.returnValue === "confirm");
      },
      { once: true },
    );
  });

  signOutDialog.showModal();
  return confirmation;
}

signOutDialog.addEventListener("click", (event) => {
  if (event.target !== signOutDialog) return;
  const rect = signOutDialog.getBoundingClientRect();
  const inside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;
  if (!inside) signOutDialog.close("cancel");
});

async function request(path, options) {
  const response = await fetch(path, {
    ...options,
    headers: {
      "content-type": "application/json",
      ...options?.headers,
    },
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(
      i18n.error(result.error || i18n.t("request_failed", { status: response.status })),
    );
  }
  return result;
}

async function loadLanguagePreference() {
  try {
    const response = await fetch("/api/auth/me");
    const result = await response.json();
    if (response.status === 401) {
      accountSignIn.hidden = false;
      return;
    }
    if (!response.ok) {
      throw new Error(
        result.error || i18n.t("request_failed", { status: response.status }),
      );
    }

    currentUser = result.user;
    if (currentUser?.language) i18n.setLanguage(currentUser.language);
    if (currentUser?.email) {
      accountEmail.textContent = currentUser.email;
      accountEmail.hidden = false;
      accountSignIn.hidden = true;
      signOutButton.hidden = false;
    }
  } catch (error) {
    showFeedback(
      error instanceof Error
        ? i18n.error(error.message)
        : i18n.t("language_load_failed"),
      "error",
      6000,
    );
  }
}

languageButton.addEventListener("click", () => {
  languageSelect.value = i18n.getLanguage();
  languageDialogFeedback.textContent = "";
  languageDialogFeedback.hidden = true;
  languageDialog.showModal();
  document.body.classList.add("dialog-open");
});

cancelLanguageButton.addEventListener("click", () => languageDialog.close());
languageDialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
});
languageDialog.addEventListener("click", (event) => {
  if (event.target !== languageDialog) return;
  const rect = languageDialog.getBoundingClientRect();
  const inside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;
  if (!inside) languageDialog.close();
});

languageForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const selectedLanguage = languageSelect.value;
  const saveButton = languageForm.querySelector('button[type="submit"]');
  saveButton.disabled = true;
  showFeedback("");

  try {
    if (currentUser) {
      const result = await request("/api/auth/me", {
        method: "PATCH",
        body: JSON.stringify({ language: selectedLanguage }),
      });
      currentUser = result.user;
      i18n.setLanguage(currentUser.language);
      showFeedback(i18n.t("language_saved_account"));
    } else {
      i18n.setLanguage(selectedLanguage);
      showFeedback(i18n.t("language_saved_device"));
    }
    languageDialog.close();
  } catch (error) {
    languageDialogFeedback.textContent =
      error instanceof Error ? i18n.error(error.message) : i18n.t("language_save_failed");
    languageDialogFeedback.hidden = false;
  } finally {
    saveButton.disabled = false;
  }
});

function updateLanguageDisplay() {
  languageSelect.value = i18n.getLanguage();
  languageCurrent.textContent = i18n.t(
    i18n.getLanguage() === "th" ? "language_thai" : "language_english",
  );
  updateThemeDisplay();
}

function updateThemeDisplay() {
  const isDark = window.DeadlineTheme.getTheme() === "dark";
  themeButton.setAttribute("aria-pressed", String(isDark));
  themeCurrent.textContent = i18n.t(isDark ? "theme_dark" : "theme_light");
}

themeButton.addEventListener("click", () => {
  window.DeadlineTheme.setTheme(
    window.DeadlineTheme.getTheme() === "dark" ? "light" : "dark",
  );
  updateThemeDisplay();
});

window.addEventListener("app-language-change", updateLanguageDisplay);
updateLanguageDisplay();

menuButton.addEventListener("click", () => {
  window.location.href = "/dashboard.html";
});

signOutButton.addEventListener("click", async () => {
  if (!(await confirmSignOut())) return;
  signOutButton.disabled = true;

  try {
    const response = await fetch("/api/auth/logout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{}",
    });
    if (!response.ok) throw new Error(i18n.t("sign_out_failed"));
    showFeedback(i18n.t("sign_out_success"));
    window.setTimeout(() => window.location.replace("/index.html"), 1400);
  } catch (error) {
    signOutButton.disabled = false;
    showFeedback(
      error instanceof Error ? i18n.error(error.message) : i18n.t("sign_out_failed"),
      "error",
      6000,
    );
  }
});

loadLanguagePreference();
