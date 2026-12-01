let authMode = "login";

const form = document.querySelector("#auth-page-form");
const feedback = document.querySelector("#auth-page-feedback");
const password = document.querySelector("#auth-page-password");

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
    throw new Error(result.error || `Request failed (${response.status}).`);
  }
  return result;
}

async function redirectIfLoggedIn() {
  try {
    await request("/api/auth/me");
    window.location.replace("dashboard.html");
  } catch {
    // Stay on sign-in/sign-up page.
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
      ? "Create account"
      : "Sign in";
    document.querySelector("#auth-page-submit").textContent = isRegister
      ? "Sign up"
      : "Sign in";
    password.autocomplete = isRegister ? "new-password" : "current-password";
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = document.querySelector("#auth-page-email").value;
  const secret = password.value;
  const endpoint = authMode === "register"
    ? "/api/auth/register"
    : "/api/auth/login";
  feedback.textContent = "Please wait…";
  try {
    await request(endpoint, {
      method: "POST",
      body: JSON.stringify({ email, password: secret }),
    });
    window.location.replace("dashboard.html");
  } catch (error) {
    feedback.textContent = error instanceof Error ? error.message : "Authentication failed.";
  }
});

redirectIfLoggedIn();
