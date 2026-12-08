/* iParkar Learning — access-period cards on /practice-exams/<code>/ pages.
   Click a card, or use the arrow keys, to select Exam Ready, Extended Prep or Full-Year Prep:
   the card lifts, shows a "Selected" tag and its Buy button turns primary. Links inside a card
   still work as normal. The /practice-exams/ overview has the same behaviour in app.js. */
(function () {
  "use strict";
  var grid = document.querySelector(".px-plans__grid");
  if (!grid) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function cards() { return Array.prototype.slice.call(grid.querySelectorAll("[data-px-plan]")); }
  function replay(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function select(i, focus) {
    cards().forEach(function (c, k) {
      var on = k === i, was = c.classList.contains("is-selected");
      c.classList.toggle("is-selected", on);
      c.setAttribute("aria-checked", String(on));
      c.tabIndex = on ? 0 : -1;
      var cta = c.querySelector(".plan-mcard__cta");
      if (cta) cta.classList.toggle("ip-btn--primary", on);
      if (on && !was && !reduce) replay(c, "plan-pop");
      if (on && focus) c.focus();
    });
  }
  grid.addEventListener("click", function (e) {
    var c = e.target.closest("[data-px-plan]");
    if (c && !e.target.closest("a")) select(Number(c.getAttribute("data-px-plan")));
  });
  grid.addEventListener("keydown", function (e) {
    var c = e.target.closest("[data-px-plan]");
    if (!c || e.target.closest("a")) return;
    var n = cards().length, k = Number(c.getAttribute("data-px-plan")), next = null;
    if (e.key === " " || e.key === "Enter") next = k;
    else if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (k + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (k + n - 1) % n;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  });
})();
