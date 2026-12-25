// Behaviour of the home page: project filter, pinned header and call bar, menu, construction frames.
import "./level";

const $ = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

/* Filter ------------------------------------------------------------------ */
const cards = [...document.querySelectorAll<HTMLElement>("[data-card]")];
const cityButtons = [...document.querySelectorAll<HTMLButtonElement>("[data-filter-city]")];
const stage = $<HTMLSelectElement>("f-stage");
const budget = $<HTMLSelectElement>("f-budget");
const full = $<HTMLInputElement>("f-full");
const grid = $("grid");
let city = "";

function apply(): void {
  let n = 0;
  for (const c of cards) {
    const ok = (!city || c.dataset.city === city) && (!stage.value || c.dataset.stage === stage.value) && (!budget.value || c.dataset.budget === budget.value);
    c.hidden = !ok;
    if (ok) n += 1;
  }
  cityButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filterCity === city)));
  $("found").textContent = `Знайдено: ${n}`;
  $("empty").hidden = n > 0;
  if (!reduced.matches) grid.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
  updateCall();
}
function setCity(id: string): void { city = id; apply(); }

cityButtons.forEach((b) => b.addEventListener("click", () => setCity(b.dataset.filterCity ?? "")));
stage.addEventListener("change", apply);
budget.addEventListener("change", apply);
full.addEventListener("change", () => grid.classList.toggle("is-full", full.checked));
document.querySelectorAll<HTMLButtonElement>("[data-reset]").forEach((b) => b.addEventListener("click", () => {
  const inEmpty = $("empty").contains(b);
  stage.value = "";
  budget.value = "";
  setCity("");
  if (inEmpty) cityButtons[0].focus(); // the pressed button has just disappeared
}));
// First screen: the city link itself scrolls to #projects; the filter starts clean so that every project of the city is there.
document.querySelectorAll<HTMLAnchorElement>("a[data-city]").forEach((a) => a.addEventListener("click", () => {
  stage.value = "";
  budget.value = "";
  setCity(a.dataset.city ?? "");
}));

/* Call bar ---------------------------------------------------------------- */
const bar = $("callbar");
const callLink = $<HTMLAnchorElement>("call-link");
const ask = $<HTMLButtonElement>("call-ask");
const choice = $("call-choice");
const menu = $<HTMLDialogElement>("menu");
let past = false;
let atContacts = false;

function closeChoice(): void { choice.hidden = true; ask.setAttribute("aria-expanded", "false"); }
function updateCall(): void {
  const b = cityButtons.find((x) => x.dataset.filterCity === city);
  const name = b?.dataset.name;
  const phone = b?.dataset.phone;
  const two = Boolean(name) && !phone;
  callLink.hidden = two;
  ask.hidden = !two;
  callLink.textContent = name ? `Подзвонити: ${name}` : "Подзвонити у відділ продажу";
  callLink.href = phone ? `tel:${phone.replace(/[^+\d]/g, "")}` : bar.dataset.general ?? "";
  closeChoice();
}
function showBar(): void {
  bar.hidden = !past || atContacts || menu.open;
  if (bar.hidden) closeChoice();
}
ask.addEventListener("click", () => {
  choice.hidden = !choice.hidden;
  ask.setAttribute("aria-expanded", String(!choice.hidden));
});
bar.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !choice.hidden) { closeChoice(); ask.focus(); }
});

/* Header after the first screen ------------------------------------------- */
const top = $("top-bar");
new IntersectionObserver(([e]) => {
  past = !e.isIntersecting && e.boundingClientRect.bottom < 100;
  top.classList.toggle("is-stuck", past);
  showBar();
}, { rootMargin: "-72px 0px 0px 0px" }).observe($("hero"));
const ends = new Set<Element>();
const endObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => (e.isIntersecting ? ends.add(e.target) : ends.delete(e.target)));
  atContacts = ends.size > 0;
  showBar();
});
[$("contacts"), $("footer")].forEach((el) => endObserver.observe(el));

/* Menu -------------------------------------------------------------------- */
const openMenu = $("menu-open");
openMenu.addEventListener("click", () => {
  menu.showModal();
  openMenu.setAttribute("aria-expanded", "true");
  document.documentElement.style.overflow = "hidden";
  showBar();
});
$("menu-close").addEventListener("click", () => menu.close());
menu.addEventListener("close", () => {
  openMenu.setAttribute("aria-expanded", "false");
  document.documentElement.style.overflow = "";
  showBar();
});
menu.addEventListener("click", (e) => { if ((e.target as Element).closest("a")) menu.close(); });
menu.addEventListener("keydown", (e) => {
  if (e.key !== "Tab") return;
  const items = [...menu.querySelectorAll<HTMLElement>("a, button")];
  const edge = e.shiftKey ? items[0] : items[items.length - 1];
  if (document.activeElement === edge) { e.preventDefault(); (e.shiftKey ? items[items.length - 1] : items[0]).focus(); }
});
matchMedia("(min-width: 1100px)").addEventListener("change", (e) => { if (e.matches && menu.open) menu.close(); });

/* Construction frames ----------------------------------------------------- */
const frames = [...$("frames").children] as HTMLElement[];
const thumbs = [...$("thumbs").querySelectorAll<HTMLButtonElement>("button")];
const range = $<HTMLInputElement>("frame-range");
const prev = $<HTMLButtonElement>("frame-prev");
const next = $<HTMLButtonElement>("frame-next");
let at = frames.length - 1;

function show(i: number): void {
  const to = Math.max(0, Math.min(frames.length - 1, i));
  const date = thumbs[to].dataset.date ?? "";
  if (to !== at) {
    frames.forEach((f, k) => { f.classList.toggle("is-prev", k === at); f.classList.toggle("is-on", k === to); f.classList.toggle("is-new", k === to); });
    at = to;
  }
  $("frame-date").textContent = date;
  thumbs.forEach((t, k) => (k === to ? t.setAttribute("aria-current", "true") : t.removeAttribute("aria-current")));
  range.value = String(to + 1);
  range.setAttribute("aria-valuetext", date);
  prev.disabled = to === 0;
  next.disabled = to === frames.length - 1;
}
thumbs.forEach((t, k) => t.addEventListener("click", () => show(k)));
$("thumbs").addEventListener("keydown", (e) => {
  const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
  if (!step) return;
  e.preventDefault();
  show(at + step);
  thumbs[at].focus();
});
range.addEventListener("input", () => show(Number(range.value) - 1));
prev.addEventListener("click", () => show(at - 1));
next.addEventListener("click", () => show(at + 1));
show(at);
