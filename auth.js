let authMode = "login";

const i18n = window.DeadlineI18n;
const form = document.querySelector("#auth-page-form");
const feedback = document.querySelector("#auth-page-feedback");
const password = document.querySelector("#auth-page-password");
const confirmPassword = document.querySelector("#auth-page-confirm-password");
const confirmLabel = document.querySelector("#auth-page-confirm-label");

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
    throw new Error(result.error || i18n.t("request_failed", { status: response.status }));
  }
  return result;
}

async function redirectIfLoggedIn() {
  let isLoggedIn = false;
  try {
    const response = await fetch("/api/auth/me");
    if (response.ok) {
      isLoggedIn = true;
      window.location.replace("/dashboard.html");
      return;
    }

    if (response.status !== 401) {
      feedback.textContent = i18n.t("request_failed", { status: response.status });
    }
  } catch {
    feedback.textContent = i18n.t("auth_failed");
  } finally {
    if (!isLoggedIn) document.body.classList.remove("auth-checking");
  }
}

document.querySelectorAll("[data-auth-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    authMode = button.dataset.authMode;
    form.reset();
    feedback.textContent = "";
    document.querySelectorAll(".auth-tab").forEach((tab) => {
      tab.classList.toggle("active", tab === button);
    });
    const isRegister = authMode === "register";
    document.querySelector("#auth-page-title").textContent = isRegister
      ? i18n.t("auth_create_account")
      : i18n.t("auth_sign_in");
    document.querySelector("#auth-page-submit").textContent = isRegister
      ? i18n.t("auth_sign_up")
      : i18n.t("auth_sign_in");
    password.autocomplete = isRegister ? "new-password" : "current-password";
    confirmLabel.hidden = !isRegister;
    confirmPassword.required = isRegister;
    confirmPassword.value = "";
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (window.location.protocol === "file:") {
    feedback.textContent = i18n.t("serve_app_to_sign_in");
    return;
  }

  const email = document.querySelector("#auth-page-email").value;
  const secret = password.value;
  if (authMode === "register" && secret !== confirmPassword.value) {
    feedback.textContent = i18n.t("auth_password_mismatch");
    confirmPassword.focus();
    return;
  }
  const endpoint = authMode === "register"
    ? "/api/auth/register"
    : "/api/auth/login";
  feedback.textContent = i18n.t("auth_waiting");
  try {
    await request(endpoint, {
      method: "POST",
      body: JSON.stringify({
        email,
        password: secret,
        ...(authMode === "register" ? { confirmPassword: confirmPassword.value } : {}),
      }),
    });
    window.location.replace("/dashboard.html");
  } catch (error) {
    feedback.textContent = error instanceof Error
      ? i18n.error(error.message)
      : i18n.t("auth_failed");
  }
});

redirectIfLoggedIn();
