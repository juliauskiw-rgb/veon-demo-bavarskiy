// Tabs for houses, gallery thumbs, sticky call bar. No libraries.
document.querySelectorAll<HTMLElement>("[data-houses]").forEach((root) => {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  const select = (i: number, focus = false) => {
    tabs.forEach((t, k) => { t.setAttribute("aria-selected", String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    panels.forEach((p, k) => p.setAttribute("data-active", String(k === i)));
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      const n = tabs.length;
      if (e.key === "ArrowRight") { e.preventDefault(); select((i + 1) % n, true); }
      if (e.key === "ArrowLeft") { e.preventDefault(); select((i - 1 + n) % n, true); }
      if (e.key === "Home") { e.preventDefault(); select(0, true); }
      if (e.key === "End") { e.preventDefault(); select(n - 1, true); }
    });
  });
  panels.forEach((p) => {
    const slides = Array.from(p.querySelectorAll<HTMLElement>("[data-slide]"));
    const thumbs = Array.from(p.querySelectorAll<HTMLButtonElement>("[data-thumb]"));
    thumbs.forEach((th, k) => th.addEventListener("click", () => {
      slides.forEach((s, j) => s.setAttribute("data-on", String(j === k)));
      thumbs.forEach((x, j) => x.setAttribute("aria-pressed", String(j === k)));
    }));
  });
});
// Sticky call bar appears after the first screen (phones only, via CSS)
const bar = document.getElementById("callbar");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  bar.classList.add("is-armed");
  new IntersectionObserver(([e]) => bar.classList.toggle("is-on", !e.isIntersecting), { threshold: 0 }).observe(hero);
}
// close mobile menu on link click
document.querySelectorAll<HTMLDetailsElement>("details.menu").forEach((d) => d.querySelectorAll("a.menu__a").forEach((a) => a.addEventListener("click", () => (d.open = false))));
