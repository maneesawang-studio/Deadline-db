(() => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("/service-worker.js", { updateViaCache: "none" })
      .then((registration) => registration.update())
      .catch((error) => {
        console.error("Service worker update failed:", error);
      });
  }

  const installButton = document.querySelector("#install-app");
  const i18n = window.DeadlineI18n;
  let installPrompt;

  window.addEventListener("beforeinstallprompt", (event) => {
    if (!installButton) {
      return;
    }

    event.preventDefault();
    installPrompt = event;
  });

  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    if (installButton) {
      installButton.disabled = true;
      installButton.querySelector("span:nth-child(2)").textContent = i18n.t("app_installed");
    }
  });

  installButton?.addEventListener("click", async () => {
    if (!installPrompt) {
      window.alert(i18n.t("install_instructions"));
      return;
    }

    await installPrompt.prompt();
    installPrompt = null;
  });
})();
