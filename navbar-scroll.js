(() => {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  const mobileViewport = window.matchMedia("(max-width: 768px)");
  const hideAfterScroll = 28;
  const hideDelay = 220;
  let previousScrollY = window.scrollY;
  let downwardDistance = 0;
  let hideTimeout = null;

  function showNavbar() {
    if (hideTimeout !== null) {
      window.clearTimeout(hideTimeout);
      hideTimeout = null;
    }
    downwardDistance = 0;
    navbar.classList.remove("navbar-hidden");
  }

  function handleScroll() {
    const currentScrollY = Math.max(window.scrollY, 0);
    const scrollDelta = currentScrollY - previousScrollY;

    if (!mobileViewport.matches) {
      showNavbar();
    } else if (currentScrollY <= navbar.offsetHeight || scrollDelta < 0) {
      showNavbar();
    } else if (scrollDelta > 0) {
      downwardDistance += scrollDelta;
      if (
        downwardDistance >= hideAfterScroll &&
        hideTimeout === null &&
        !navbar.classList.contains("navbar-hidden")
      ) {
        hideTimeout = window.setTimeout(() => {
          hideTimeout = null;
          if (mobileViewport.matches && window.scrollY > navbar.offsetHeight) {
            navbar.classList.add("navbar-hidden");
          }
        }, hideDelay);
      }
    }

    previousScrollY = currentScrollY;
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", () => {
    previousScrollY = window.scrollY;
    if (!mobileViewport.matches) showNavbar();
  });
})();
