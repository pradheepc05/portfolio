/**
 * Visual + runtime smoke audit against a running server (default http://localhost:3000).
 * Captures screenshots to the directory given as argv[2] (or a temp dir) and
 * prints a compact JSON report. Used during development to inspect layout.
 *
 * Usage: node scripts/audit.mjs [baseUrl] [outDir]
 */
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const baseUrl = process.argv[2] ?? "http://localhost:3000";
const outDir = process.argv[3] ?? path.join(os.tmpdir(), "portfolio-audit");
const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

await mkdir(outDir, { recursive: true });

const viewports = [
  { name: "desktop", width: 1440, height: 900, mobile: false },
  { name: "tablet", width: 820, height: 1180, mobile: false },
  { name: "mobile", width: 390, height: 844, mobile: true },
];

const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
  args: ["--hide-scrollbars"],
});

const report = {};

const summarize = (list) => {
  const counts = new Map();
  for (const item of list) {
    const key = item.length > 220 ? `${item.slice(0, 220)}…` : item;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return Array.from(counts, ([message, count]) => (count > 1 ? `${message} (×${count})` : message));
};

for (const vp of viewports) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    isMobile: vp.mobile,
    hasTouch: vp.mobile,
  });
  const page = await context.newPage();
  const consoleMessages = [];
  const failedRequests = [];
  page.on("console", (msg) => {
    if (["error", "warning"].includes(msg.type())) {
      consoleMessages.push(`${msg.type()}: ${msg.text()}`);
    }
  });
  page.on("pageerror", (err) => consoleMessages.push(`pageerror: ${err.message}`));
  page.on("requestfailed", (req) => failedRequests.push(`${req.url()} — ${req.failure()?.errorText}`));
  page.on("response", (res) => {
    if (res.status() >= 400) failedRequests.push(`${res.status()} ${res.url()}`);
  });

  await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.documentElement.dataset.preloader === "done", null, {
    timeout: 15000,
  });
  await page.waitForTimeout(3200);

  const info = await page.evaluate(() => {
    const canvas = document.querySelector("canvas");
    const fallback = document.querySelector('[data-testid="scene-fallback"]');
    const h1 = document.querySelector("h1");
    return {
      title: document.title,
      h1: h1?.innerText.replace(/\s+/g, " ").trim(),
      canvas: canvas ? { w: canvas.clientWidth, h: canvas.clientHeight } : null,
      fallbackVisible: fallback ? getComputedStyle(fallback).display !== "none" : false,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      docHeight: document.documentElement.scrollHeight,
      preloaderInDom: Boolean(document.querySelector("div[data-preloader]")),
      navHeight: document.querySelector("header")?.getBoundingClientRect().height,
      heroHeight: document.querySelector("#home")?.getBoundingClientRect().height,
      heroTitleBox: (() => {
        const r = h1?.getBoundingClientRect();
        return r ? { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) } : null;
      })(),
      stageBox: (() => {
        const r = document.querySelector('[data-hero="stage"]')?.getBoundingClientRect();
        return r ? { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) } : null;
      })(),
      sections: Array.from(document.querySelectorAll("main > section")).map((s) => s.id),
      revealHidden: Array.from(document.querySelectorAll("[data-reveal]")).filter((el) => {
        const cs = getComputedStyle(el);
        return cs.visibility === "hidden" || cs.opacity === "0";
      }).length,
      gl: (() => {
        const c = document.querySelector("canvas");
        if (!c) return null;
        return true;
      })(),
    };
  });

  await page.screenshot({ path: path.join(outDir, `${vp.name}-hero.png`) });
  await page.screenshot({ path: path.join(outDir, `${vp.name}-full.png`), fullPage: true });

  report[vp.name] = {
    ...info,
    consoleMessages: summarize(consoleMessages),
    failedRequests,
  };
  await context.close();
}

// Reduced motion (desktop)
{
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const msgs = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && msgs.push(`${m.type()}: ${m.text()}`));
  page.on("pageerror", (e) => msgs.push(`pageerror: ${e.message}`));
  await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.documentElement.dataset.preloader === "done", null, { timeout: 8000 });
  await page.waitForTimeout(1500);
  const info = await page.evaluate(() => ({
    preloaderInDom: Boolean(document.querySelector("div[data-preloader]")),
    canvas: Boolean(document.querySelector("canvas")),
    revealHidden: Array.from(document.querySelectorAll("[data-reveal]")).filter((el) => {
      const cs = getComputedStyle(el);
      return cs.visibility === "hidden" || cs.opacity === "0";
    }).length,
  }));
  await page.screenshot({ path: path.join(outDir, "reduced-hero.png") });
  report.reduced = { ...info, msgs: summarize(msgs) };
  await context.close();
}

await browser.close();

// WebGL-disabled fallback
{
  const b = await chromium.launch({
    executablePath: chromePath,
    headless: true,
    args: ["--disable-webgl", "--disable-webgl2", "--disable-gpu"],
  });
  const context = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const msgs = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && msgs.push(`${m.type()}: ${m.text()}`));
  page.on("pageerror", (e) => msgs.push(`pageerror: ${e.message}`));
  await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.documentElement.dataset.preloader === "done", null, { timeout: 8000 });
  await page.waitForTimeout(1800);
  const info = await page.evaluate(() => {
    const fb = document.querySelector('[data-testid="scene-fallback"]');
    return {
      canvas: Boolean(document.querySelector("canvas")),
      fallback: Boolean(fb),
      fallbackLoading: fb?.getAttribute("data-loading"),
      heroHeight: document.querySelector("#home")?.getBoundingClientRect().height,
    };
  });
  await page.screenshot({ path: path.join(outDir, "fallback-hero.png") });
  report.webglDisabled = { ...info, msgs };
  await context.close();
  await b.close();
}

console.log(JSON.stringify(report, null, 2));
