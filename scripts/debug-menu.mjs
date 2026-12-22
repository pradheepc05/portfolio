import { chromium } from "@playwright/test";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const browser = await chromium.launch({ executablePath: chromePath, headless: true });
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 2,
});
const page = await context.newPage();
const logs = [];
page.on("console", (m) => logs.push(`${m.type()}: ${m.text().slice(0, 300)}`));
page.on("pageerror", (e) => logs.push(`pageerror: ${e.message}`));
await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
await page.waitForFunction(() => document.documentElement.dataset.preloader === "done", null, { timeout: 15000 });
await page.waitForTimeout(1400);

const snap = () =>
  page.evaluate(() => {
    const menu = document.getElementById("mobile-menu");
    const toggle = document.querySelector('header button[aria-controls="mobile-menu"]');
    if (!menu) return { menu: null, expanded: toggle?.getAttribute("aria-expanded") };
    const cs = getComputedStyle(menu);
    const r = menu.getBoundingClientRect();
    return {
      state: menu.getAttribute("data-state"),
      styleAttr: menu.getAttribute("style"),
      visibility: cs.visibility,
      opacity: cs.opacity,
      transform: cs.transform,
      top: Math.round(r.top),
      height: Math.round(r.height),
      expanded: toggle?.getAttribute("aria-expanded"),
      htmlOverflow: document.documentElement.style.overflow,
      active: document.activeElement?.tagName + ":" + (document.activeElement?.textContent || "").trim().slice(0, 20),
    };
  });

console.log("before open", await snap());
await page.locator('header button[aria-controls="mobile-menu"]').click();
await page.waitForTimeout(120);
console.log("open +120ms", await snap());
await page.waitForTimeout(800);
console.log("open +920ms", await snap());
await page.waitForTimeout(1500);
console.log("open +2400ms", await snap());
console.log("logs", logs);
await browser.close();
