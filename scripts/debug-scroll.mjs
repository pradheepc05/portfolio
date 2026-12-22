import { chromium } from "@playwright/test";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const browser = await chromium.launch({ executablePath: chromePath, headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
const logs = [];
page.on("console", (m) => logs.push(`${m.type()}: ${m.text().slice(0, 400)}`));
page.on("pageerror", (e) => logs.push(`pageerror: ${e.message}`));

await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(4500);

const state = () =>
  page.evaluate(() => ({
    y: window.scrollY,
    htmlClass: document.documentElement.className,
    htmlStyle: document.documentElement.getAttribute("style"),
    bodyStyle: document.body.getAttribute("style"),
    htmlOverflow: getComputedStyle(document.documentElement).overflow,
    bodyOverflow: getComputedStyle(document.body).overflow,
    docH: document.documentElement.scrollHeight,
    innerH: window.innerHeight,
    preloader: document.querySelector("div[data-preloader]") ? "present" : "gone",
    dataset: document.documentElement.dataset.preloader,
    active: document.activeElement?.tagName + "#" + (document.activeElement?.id || ""),
  }));

console.log("initial", await state());
await page.mouse.move(720, 450);
await page.mouse.wheel(0, 700);
await page.waitForTimeout(900);
console.log("after wheel 700", await state());
await page.mouse.wheel(0, 700);
await page.waitForTimeout(900);
console.log("after wheel 1400", await state());
await page.evaluate(() => window.scrollTo(0, 1500));
await page.waitForTimeout(500);
console.log("after window.scrollTo 1500", await state());
console.log("logs", logs.filter((l) => !l.includes("Download the React DevTools")));
await browser.close();
