// The level rises once when a project picture comes into view. Without a script or with reduced motion it is simply there.
const items = document.querySelectorAll<HTMLElement>(".lvl[data-rise]");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      io.unobserve(el);
      el.dataset.rise = "play";
      el.querySelector(".lvl__color")?.addEventListener("animationend", () => { el.dataset.rise = "done"; }, { once: true });
    }
  }, { threshold: 0.25 });
  items.forEach((el) => { el.dataset.rise = "wait"; io.observe(el); });
}
export {};
