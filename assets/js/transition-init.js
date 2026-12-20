(() => {
  const opensMenu = document.currentScript.hasAttribute("data-menu-entry");
  let transitionTheme;

  try {
    transitionTheme = sessionStorage.getItem("grout-page-transition");
    sessionStorage.removeItem("grout-page-transition");
  } catch {
    // The direct menu intro can still run when storage is unavailable.
  }

  const classes = document.documentElement.classList;
  if ((!opensMenu && transitionTheme === "site") ||
      (opensMenu && transitionTheme === "menu")) {
    classes.add("page-transition-active", `page-transition-to-${transitionTheme}`, "page-transition-reveal");
  } else if (opensMenu) {
    classes.add("page-transition-menu-entry", "page-transition-from-site", "page-transition-to-menu");
    window.addEventListener("animationend", (event) => {
      if (event.animationName === "menu-entry-background") {
        classes.remove("page-transition-menu-entry", "page-transition-from-site", "page-transition-to-menu");
      }
    });
  }
})();
