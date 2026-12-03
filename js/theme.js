// Light/dark toggle. The initial theme is set by a tiny inline script in <head> to avoid a flash.
(function () {
  const root = document.documentElement, btn = document.getElementById("theme");
  const saved = () => { try { return localStorage.getItem("theme"); } catch (e) { return null; } };
  const current = () => root.getAttribute("data-theme") || "light";
  function apply(t, persist) {
    root.setAttribute("data-theme", t);
    if (btn) btn.setAttribute("aria-pressed", String(t === "dark"));
    if (persist) { try { localStorage.setItem("theme", t); } catch (e) { /* storage blocked: choice lasts for this visit */ } }
    document.dispatchEvent(new Event("themechange")); // the map redraws in the new colors
  }
  if (btn) {
    btn.setAttribute("aria-pressed", String(current() === "dark"));
    btn.addEventListener("click", () => apply(current() === "dark" ? "light" : "dark", true));
  }
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  if (mq.addEventListener) mq.addEventListener("change", (e) => { if (!saved()) apply(e.matches ? "dark" : "light", false); });
})();
