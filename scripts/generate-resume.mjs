/**
 * Renders scripts/resume.html to public/resume.pdf with headless Chrome.
 * The HTML contains only verified facts supplied by Pradheep C.
 *
 * Run with: npm run resume
 * Override the browser with CHROME_PATH if Chrome/Chromium lives elsewhere.
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, rm, stat } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "scripts", "resume.html");
const output = path.join(root, "public", "resume.pdf");

const candidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const chrome = candidates.find((candidate) => existsSync(candidate));
if (!chrome) {
  console.error("No Chrome/Chromium found. Set CHROME_PATH and re-run `npm run resume`.");
  process.exit(1);
}

const profileDir = await mkdtemp(path.join(os.tmpdir(), "resume-chrome-"));

try {
  const result = spawnSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--no-pdf-header-footer",
      `--user-data-dir=${profileDir}`,
      `--print-to-pdf=${output}`,
      pathToFileURL(source).href,
    ],
    { encoding: "utf8", timeout: 60_000 },
  );

  if (result.error) throw result.error;
  if (!existsSync(output)) {
    console.error(result.stderr || result.stdout || "Chrome did not produce a PDF.");
    process.exit(1);
  }

  const info = await stat(output);
  console.log(`resume  public/resume.pdf (${Math.round(info.size / 1024)} KB)`);
} finally {
  await rm(profileDir, { recursive: true, force: true }).catch(() => undefined);
}
