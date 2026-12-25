// Content of the home page. Facts: veon/client.json; wording: design/concept.md §8.
export const NOTE = "Розділ з'явиться в повній версії сайту";

export const PHONES = {
  general: "+38 098 258 86 29",
  royalTown: "+38 067 883 70 23",
  centralCity: "+38 066 883 70 23",
  truskavets: "+38 098 121 24 37",
  office: "+38 050 373 62 33",
} as const;

export const tel = (phone: string): string => `tel:${phone.replace(/[^+\d]/g, "")}`;

export type CityId = "mukachevo" | "truskavets" | "yaremche" | "frankivsk" | "uzhhorod";

export interface City {
  id: CityId;
  name: string;
  count: string;
  price: string;
  project: string;
  image: string;
  ready: number;
  /** Sales office for the pinned call bar; Mukachevo has two and asks which one. */
  phone: string | null;
}

export const CITIES: City[] = [
  { id: "mukachevo", name: "Мукачево", count: "4 проєкти", price: "від $1150/м²", project: "Royal Town, 1 черга", image: "royal-town-1", ready: 94, phone: null },
  { id: "truskavets", name: "Трускавець", count: "4 проєкти", price: "від $1150/м²", project: "Бориславська, 20а", image: "boryslavska-20a", ready: 78, phone: PHONES.truskavets },
  { id: "yaremche", name: "Яремче", count: "1 проєкт", price: "від $1600/м²", project: "Skelya Residence", image: "skelya", ready: 68, phone: PHONES.general },
  { id: "frankivsk", name: "Івано-Франківськ", count: "1 проєкт", price: "від $800/м²", project: "ЖК «Автентика»", image: "avtentyka", ready: 18, phone: PHONES.office },
  { id: "uzhhorod", name: "Ужгород", count: "1 проєкт", price: "$2600/м²", project: "The One Hill", image: "one-hill", ready: 0, phone: PHONES.general },
];

export type Stage = "start" | "build" | "near" | "done";
export type Budget = "b1" | "b2" | "b3" | "b4";

export interface Project {
  id: string;
  name: string;
  city: CityId;
  place: string;
  price: string;
  priceNote?: string;
  /** Lowest price per m², USD; null when the source gives none. */
  from: number | null;
  term: string;
  /** Readiness, %; null when the source gives none. 100 = commissioned. */
  ready: number | null;
  phone: string;
  photo?: boolean;
}

const ASK_TERM = "Термін уточнюйте у відділі продажу";

export const PROJECTS: Project[] = [
  { id: "boryslavska-9v", name: "Бориславська, 9в", city: "truskavets", place: "Трускавець", price: "від $1400/м²", from: 1400, term: "Введено в експлуатацію", ready: 100, phone: PHONES.truskavets, photo: true },
  { id: "royal-town-1", name: "Royal Town, 1 черга", city: "mukachevo", place: "Мукачево", price: "$1200–1300/м²", from: 1200, term: ASK_TERM, ready: 94, phone: PHONES.royalTown },
  { id: "boryslavska-20a", name: "Бориславська, 20а", city: "truskavets", place: "Трускавець", price: "$1150–1200/м²", from: 1150, term: "Здача II кв. 2027", ready: 78, phone: PHONES.truskavets },
  { id: "skelya", name: "Skelya Residence", city: "yaremche", place: "Яремче", price: "від $1600/м²", priceNote: "за повної оплати", from: 1600, term: "Здача II кв. 2027", ready: 68, phone: PHONES.general },
  { id: "central-city-1", name: "Central City Mukachevo", city: "mukachevo", place: "Мукачево", price: "$1200–1300/м²", from: 1200, term: "Здача I кв. 2027", ready: 51, phone: PHONES.centralCity },
  { id: "royal-town-2", name: "Royal Town, 2 черга", city: "mukachevo", place: "Мукачево", price: "$1150–1250/м²", from: 1150, term: "Здача III кв. 2027", ready: 51, phone: PHONES.royalTown },
  { id: "lumierra", name: "Lumierra Residence", city: "truskavets", place: "Трускавець", price: "$1150–1200/м²", from: 1150, term: "Здача IV кв. 2027", ready: 21, phone: PHONES.truskavets },
  { id: "avtentyka", name: "ЖК «Автентика»", city: "frankivsk", place: "с. Крихівці, Івано-Франківськ", price: "$800–850/м²", from: 800, term: "Здача III кв. 2027", ready: 18, phone: PHONES.office },
  { id: "towers", name: "Towers Truskavets", city: "truskavets", place: "Трускавець", price: "$1350–1500/м²", from: 1350, term: "Здача IV кв. 2028", ready: 9, phone: PHONES.truskavets },
  { id: "one-hill", name: "The One Hill", city: "uzhhorod", place: "Ужгород", price: "$2600/м²", priceNote: "за повної оплати", from: 2600, term: ASK_TERM, ready: 0, phone: PHONES.general },
  { id: "central-city-2", name: "Central City, II черга", city: "mukachevo", place: "Мукачево", price: "Ціну уточнюйте", from: null, term: "Готовність і термін уточнюйте", ready: null, phone: PHONES.centralCity },
];

/** Limits: ux/demo-home.md §7. */
export function stageOf(p: Project): Stage | "" {
  if (p.ready === null) return "";
  if (p.ready >= 100) return "done";
  if (p.ready > 60) return "near";
  return p.ready > 10 ? "build" : "start";
}
export function budgetOf(p: Project): Budget | "" {
  if (p.from === null) return "";
  if (p.from < 1000) return "b1";
  if (p.from <= 1300) return "b2";
  return p.from <= 2000 ? "b3" : "b4";
}

export const STAGES: [Stage, string][] = [["start", "Старт"], ["build", "Будується"], ["near", "Близько до здачі"], ["done", "Збудовано"]];
export const BUDGETS: [Budget, string][] = [["b1", "до $1000"], ["b2", "$1000–1300"], ["b3", "$1301–2000"], ["b4", "понад $2000"]];

export const FRAMES = [
  { n: 82, month: "листопад", year: "2024", alt: "котлован з арматурою" },
  { n: 76, month: "березень", year: "2025", alt: "перше перекриття" },
  { n: 72, month: "травень", year: "2025", alt: "каркас нижніх поверхів" },
  { n: 66, month: "серпень", year: "2025", alt: "бетонний каркас, верхні поверхи в опалубці" },
  { n: 55, month: "листопад", year: "2025", alt: "каркас будинку, перша цегла" },
  { n: 46, month: "лютий", year: "2026", alt: "цегляні стіни на поверхах" },
  { n: 34, month: "травень", year: "2026", alt: "стіни по всій висоті" },
  { n: 9, month: "жовтень", year: "2026", alt: "вікна, початок фасадних робіт" },
];

export const MATERIALS: [string, string][] = [
  ["Вікна", "Енергоощадні металопластикові, профіль Rehau"],
  ["Опалення", "Автономне"],
  ["Утеплення", "Мінеральна вата або пінополістирол"],
  ["Стіни", "Цегла або керамоблок"],
  ["Фундамент", "Монолітна залізобетонна плита"],
];

export const LICENSE_URL = "https://e-construction.gov.ua/licensees_detail/2283351171529705274";

export const DONE = [
  { image: "done-lvivskyi-dvoryk", w: 552, widths: [560, 1100], caption: "ЖК «Львівський дворик», Львів" },
  { image: "done-nezalezhnosti-87", w: 322, widths: [340, 680], caption: "Незалежності, 87, Івано-Франківськ" },
  { image: "done-fortetsia", w: 438, widths: [440, 880], caption: "ЖК «Трускавецька Фортеця», Трускавець" },
];

export const COMMERCE_CITIES = ["Мукачево", "Трускавець", "Івано-Франківськ", "Яремче", "Львів", "Бурштин"];

export interface Office {
  city: string;
  note?: string;
  projects: string;
  phone: string;
  address: string;
  /** City and street for the map link. */
  map: string;
  email: string;
  social?: { label: string; url: string };
}

export const OFFICES: Office[] = [
  { city: "Мукачево", projects: "Royal Town, 1 і 2 черги", phone: PHONES.royalTown, address: "вул. Ужгородська, 165 А", map: "Мукачево, вул. Ужгородська, 165 А", email: "sales.royaltown@gmail.com", social: { label: "Instagram Royal Town", url: "https://www.instagram.com/royal_town_mukachevo/" } },
  { city: "Мукачево", projects: "Central City Mukachevo, I і II черги", phone: PHONES.centralCity, address: "вул. Миколи Роглєва, 4А", map: "Мукачево, вул. Миколи Роглєва, 4А", email: "central.city.mukachevo@gmail.com", social: { label: "Instagram Central City", url: "https://www.instagram.com/central_city_mukachevo/" } },
  { city: "Трускавець", projects: "Towers, Lumierra, Бориславська 20а і 9в", phone: PHONES.truskavets, address: "вул. Роксолани, 16", map: "Трускавець, вул. Роксолани, 16", email: "galdvir.truskavec@gmail.com" },
  { city: "Івано-Франківськ", note: "головний офіс", projects: "ЖК «Автентика»", phone: PHONES.office, address: "бульв. Південний, 23/31", map: "Івано-Франківськ, бульв. Південний, 23/31", email: "gal_dvir@ukr.net" },
];
export const mapUrl = (q: string): string => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const NAV: [string, string][] = [
  ["#projects", "Проєкти"],
  ["#progress", "Хід будівництва"],
  ["#payment", "Умови оплати"],
  ["#commerce", "Комерція"],
  ["#company", "Про компанію"],
  ["#contacts", "Контакти"],
];

export const SOCIALS = { instagram: "https://www.instagram.com/galytskyy_dvir", facebook: "https://www.facebook.com/Galytskyydvir" };
