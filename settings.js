const signOutButton = document.querySelector("#settings-signout");
const menuButton = document.querySelector("#settings-menu-button");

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
