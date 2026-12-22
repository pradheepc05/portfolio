/**
 * Interaction audit against a running server (dev or prod).
 * Checks wheel scrolling, anchor navigation + scrollspy, mobile menu focus
 * handling, reduced-motion behavior, clipboard copy, 404/robots/sitemap and an
 * axe accessibility scan. Prints a compact JSON report.
 *
 * Usage: node scripts/audit-interactions.mjs [baseUrl]
 */
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const baseUrl = process.argv[2] ?? "http://localhost:3000";
const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const browser = await chromium.launch({ executablePath: chromePath, headless: true });

const report = {};
const summarize = (list) => {
  const counts = new Map();
  for (const item of list) {
    const key = item.length > 240 ? `${item.slice(0, 240)}…` : item;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return Array.from(counts, ([message, count]) => (count > 1 ? `${message} (×${count})` : message));
};

async function waitForReady(page) {
  await page.waitForFunction(() => document.documentElement.dataset.preloader === "done", null, {
    timeout: 15000,
  });
  await page.waitForTimeout(1400);
}

/* ------------------------------- desktop ------------------------------- */
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const msgs = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && msgs.push(`${m.type()}: ${m.text()}`));
  page.on("pageerror", (e) => msgs.push(`pageerror: ${e.message}`));

  const started = Date.now();
  await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
  const sawPreloader = await page.locator("div[data-preloader]").count();
  await waitForReady(page);
  const preloaderDoneMs = Date.now() - started;
  const afterPreloader = await page.evaluate(() => ({
    preloaderGone: !document.querySelector("div[data-preloader]"),
    htmlOverflowInline: document.documentElement.style.overflow,
    scrollHeight: document.documentElement.scrollHeight,
  }));

  // Wheel scroll down, then up
  await page.mouse.move(720, 450);
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(900);
  const yAfterDown = await page.evaluate(() => Math.round(window.scrollY));
  const headerScrolled = await page.evaluate(() => {
    const h = document.querySelector("header");
    return h ? getComputedStyle(h).backdropFilter || getComputedStyle(h).backgroundColor : null;
  });
  await page.mouse.wheel(0, -500);
  await page.waitForTimeout(900);
  const yAfterUp = await page.evaluate(() => Math.round(window.scrollY));

  // Nav anchor click: Projects
  await page.locator('header nav[aria-label="Primary"] a[href="#projects"]').click();
  await page.waitForTimeout(1900);
  const afterAnchor = await page.evaluate(() => {
    const section = document.getElementById("projects");
    const r = section.getBoundingClientRect();
    const active = document.querySelector('header nav[aria-label="Primary"] a[aria-current]');
    return {
      scrollY: Math.round(window.scrollY),
      projectTop: Math.round(r.top),
      activeHref: active?.getAttribute("href") ?? null,
      hash: window.location.hash,
    };
  });

  // Beyond Code anchor + cards
  await page.locator('header nav[aria-label="Primary"] a[href="#beyond"]').click();
  await page.waitForTimeout(1800);
  const beyond = await page.evaluate(() => {
    const section = document.getElementById("beyond");
    const cards = Array.from(section?.querySelectorAll("article.beyond-card") ?? []);
    return {
      top: section ? Math.round(section.getBoundingClientRect().top) : null,
      heading: document.getElementById("beyond-title")?.textContent?.replace(/\s+/g, " ").trim(),
      cards: cards.map((card) => card.querySelector("h3")?.textContent?.trim()),
      activeHref: document.querySelector('header nav[aria-label="Primary"] a[aria-current]')?.getAttribute("href") ?? null,
    };
  });

  // Scrollspy after wheel into contact area via End key
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(1500);
  const nearBottom = await page.evaluate(() => {
    const active = document.querySelector('header nav[aria-label="Primary"] a[aria-current]');
    const progress = document.querySelector(".scroll-progress");
    return {
      y: Math.round(window.scrollY),
      max: document.documentElement.scrollHeight - window.innerHeight,
      activeHref: active?.getAttribute("href") ?? null,
      progressTransform: progress ? getComputedStyle(progress).transform : null,
    };
  });

  // Contact section: direct email link and mailto-composing form
  const contactState = await page.evaluate(() => ({
    emailHref: document.querySelector('#contact a[href^="mailto:"]')?.getAttribute("href") ?? null,
    emailText: document.querySelector('#contact a[href^="mailto:"]')?.textContent?.trim() ?? null,
    formPresent: Boolean(document.querySelector('#contact form')),
    fieldIds: Array.from(document.querySelectorAll("#contact input, #contact textarea")).map((el) => el.id),
    submitText: document.querySelector('#contact button[type="submit"]')?.textContent?.trim() ?? null,
    statusRole: document.querySelector('#contact [role="status"]')?.getAttribute("aria-live") ?? null,
  }));

  // Static routes
  const routes = {};
  for (const route of ["/robots.txt", "/sitemap.xml", "/resume.pdf", "/og-image.png", "/images/profile.webp", "/this-page-does-not-exist"]) {
    const res = await page.request.get(`${baseUrl}${route}`);
    routes[route] = res.status();
  }

  // Axe at top of page
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
  const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();

  report.desktop = {
    sawPreloader,
    preloaderDoneMs,
    afterPreloader,
    yAfterDown,
    yAfterUp,
    headerScrolled,
    afterAnchor,
    beyond,
    nearBottom,
    contactState,
    routes,
    axe: {
      violations: axe.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.length,
        sample: v.nodes[0]?.target?.join(" "),
        summary: v.nodes[0]?.failureSummary?.slice(0, 220),
      })),
      incomplete: axe.incomplete.map((v) => v.id),
    },
    msgs: summarize(msgs),
  };
  await context.close();
}

/* ------------------------------- mobile -------------------------------- */
{
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();
  const msgs = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && msgs.push(`${m.type()}: ${m.text()}`));
  page.on("pageerror", (e) => msgs.push(`pageerror: ${e.message}`));
  await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await waitForReady(page);

  const toggle = page.locator('header button[aria-controls="mobile-menu"]');
  await toggle.click();
  await page.waitForTimeout(900);
  const menuOpen = await page.evaluate(() => {
    const menu = document.getElementById("mobile-menu");
    const active = document.activeElement;
    return {
      exists: Boolean(menu),
      state: menu?.getAttribute("data-state"),
      visibility: menu ? getComputedStyle(menu).visibility : null,
      transform: menu ? getComputedStyle(menu).transform : null,
      htmlOverflow: document.documentElement.style.overflow,
      focusedHref: active?.getAttribute("href") ?? active?.tagName,
      expanded: document.querySelector('header button[aria-controls="mobile-menu"]')?.getAttribute("aria-expanded"),
    };
  });

  // Wheel/touch scroll should be locked while the menu is open
  const yBeforeLockedWheel = await page.evaluate(() => Math.round(window.scrollY));
  await page.mouse.wheel(0, 600).catch(() => undefined);
  await page.waitForTimeout(500);
  const yAfterLockedWheel = await page.evaluate(() => Math.round(window.scrollY));

  // Tab trap: shift+tab from first focusable loops to the last
  await page.keyboard.press("Shift+Tab");
  const afterShiftTab = await page.evaluate(() => ({
    tag: document.activeElement?.tagName,
    href: document.activeElement?.getAttribute("href"),
    text: document.activeElement?.textContent?.trim().slice(0, 24),
  }));

  // Click the Projects link inside the menu
  await page.locator('#mobile-menu a[href="#projects"]').click();
  await page.waitForTimeout(2100);
  const afterMenuNav = await page.evaluate(() => {
    const menu = document.getElementById("mobile-menu");
    const section = document.getElementById("projects");
    const active = document.activeElement;
    return {
      menuInDom: Boolean(menu),
      htmlOverflow: document.documentElement.style.overflow,
      scrollY: Math.round(window.scrollY),
      projectTop: Math.round(section.getBoundingClientRect().top ?? 0),
      focusedId: active?.id || active?.tagName,
    };
  });

  // Reopen, then close with Escape
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(700);
  await toggle.click();
  await page.waitForTimeout(900);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(900);
  const afterEscape = await page.evaluate(() => {
    const menu = document.getElementById("mobile-menu");
    return {
      menuInDom: Boolean(menu),
      htmlOverflow: document.documentElement.style.overflow,
      focusedIsToggle: document.activeElement === document.querySelector('header button[aria-controls="mobile-menu"]'),
      expanded: document.querySelector('header button[aria-controls="mobile-menu"]')?.getAttribute("aria-expanded"),
    };
  });

  const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();

  report.mobile = {
    menuOpen,
    yBeforeLockedWheel,
    yAfterLockedWheel,
    afterShiftTab,
    afterMenuNav,
    afterEscape,
    axe: { violations: axe.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, sample: v.nodes[0]?.target?.join(" "), summary: v.nodes[0]?.failureSummary?.slice(0, 220) })) },
    msgs: summarize(msgs),
  };
  await context.close();
}

/* --------------------------- reduced motion ---------------------------- */
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  const msgs = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && msgs.push(`${m.type()}: ${m.text()}`));
  page.on("pageerror", (e) => msgs.push(`pageerror: ${e.message}`));
  const t0 = Date.now();
  await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await waitForReady(page);
  const preloaderDoneMs = Date.now() - t0;
  await page.mouse.move(720, 450);
  await page.mouse.wheel(0, 800);
  await page.waitForTimeout(700);
  const yAfterWheel = await page.evaluate(() => Math.round(window.scrollY));
  await page.locator('header nav[aria-label="Primary"] a[href="#skills"]').click();
  await page.waitForTimeout(700);
  const afterAnchor = await page.evaluate(() => {
    const section = document.getElementById("skills");
    return { scrollY: Math.round(window.scrollY), top: Math.round(section.getBoundingClientRect().top), hash: location.hash };
  });
  report.reduced = { preloaderDoneMs, yAfterWheel, afterAnchor, msgs: summarize(msgs) };
  await context.close();
}

await browser.close();
console.log(JSON.stringify(report, null, 2));
