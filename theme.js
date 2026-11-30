// Light/dark mode switch.
// First visit: follows the visitor's computer setting.
// After they click the button, their choice is remembered.
(function () {
  var saved = localStorage.getItem("theme");
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".theme-toggle");
    if (!button) return;

    function show(t) {
      button.textContent = t === "dark" ? "☀" : "☾";
      button.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
      button.title = button.getAttribute("aria-label");
    }
    show(theme);

    button.addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("theme", theme);
      show(theme);
    });
  });
})();
