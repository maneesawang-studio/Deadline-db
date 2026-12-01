const i18n = window.DeadlineI18n;
const signOutButton = document.querySelector("#settings-signout");
const menuButton = document.querySelector("#settings-menu-button");
const languageButton = document.querySelector("#settings-language");
const languageDialog = document.querySelector("#language-dialog");
const languageForm = document.querySelector("#language-form");
const languageSelect = document.querySelector("#language-select");
const cancelLanguageButton = document.querySelector("#cancel-language");
const settingsFeedback = document.querySelector("#settings-feedback");
let currentUser = null;

function showFeedback(message) {
  settingsFeedback.textContent = message;
  settingsFeedback.hidden = !message;
}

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
    throw new Error(i18n.error(result.error || `Request failed (${response.status}).`));
  }
  return result;
}

async function loadLanguagePreference() {
  try {
    const response = await fetch("/api/auth/me");
    const result = await response.json();
    if (response.status === 401) return;
    if (!response.ok) {
      throw new Error(result.error || `Request failed (${response.status}).`);
    }

    currentUser = result.user;
    if (currentUser?.language) i18n.setLanguage(currentUser.language);
  } catch {
    showFeedback(i18n.t("language_load_failed"));
  }
}

languageButton.addEventListener("click", () => {
  languageSelect.value = i18n.getLanguage();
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
    showFeedback(
      error instanceof Error ? error.message : i18n.t("language_save_failed"),
    );
  } finally {
    saveButton.disabled = false;
  }
});

window.addEventListener("app-language-change", () => {
  languageSelect.value = i18n.getLanguage();
});

menuButton.addEventListener("click", () => {
  window.location.href = "dashboard.html";
});

signOutButton.addEventListener("click", async () => {
  try {
    await fetch("/api/auth/logout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{}",
    });
  } finally {
    window.location.replace("index.html");
  }
});

loadLanguagePreference();
