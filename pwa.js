if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/service-worker.js").catch((error) => {
    console.error("Service worker registration failed:", error);
  });
}

const installButton = document.querySelector("#install-app");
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
    installButton.querySelector("span:nth-child(2)").textContent = "App installed";
  }
});

installButton?.addEventListener("click", async () => {
  if (!installPrompt) {
    window.alert(
      "To install Deadline, use your browser menu and choose “Install app” or “Add to Home Screen”."
    );
    return;
  }

  await installPrompt.prompt();
  installPrompt = null;
});
