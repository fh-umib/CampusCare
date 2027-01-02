// Opens every public page on a phone-sized screen and fails when a page is broken.
// The backend is not running here, so failed requests are fine; a crash or an empty page is not.
// Usage: npm run build, then npm run check:pages
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const PORT = 4179;
const ORIGIN = `http://127.0.0.1:${PORT}`;
// Add your page here when anyone can open it without signing in.
const PAGES = ['/', '/login', '/register', '/forgot-password', '/start', '/pyet', '/njoftimet', '/klubet', '/muzeu', '/nuk-ekziston'];

const server = spawn(
  process.execPath,
  ['../node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'],
  { cwd: 'frontend', stdio: 'inherit' }
);

async function waitForServer() {
  for (let i = 0; i < 60; i += 1) {
    if (server.exitCode !== null) throw new Error('The preview server stopped. Run npm run build first.');
    try {
      if ((await fetch(ORIGIN)).ok) return;
    } catch {
      // Not ready yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error('The preview server did not start.');
}

// Playwright's own browser in CI; on a laptop, the Edge or Chrome that is already installed.
async function openBrowser() {
  for (const channel of [undefined, 'msedge', 'chrome']) {
    try {
      return await chromium.launch({ channel });
    } catch {
      // Not installed. Try the next one.
    }
  }
  throw new Error('No browser found. Install Chrome or Edge, or run: npx playwright install chromium');
}

async function checkPage(browser, path) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const problems = [];
  page.on('pageerror', (error) => problems.push(`gabim: ${error.message}`));
  try {
    await page.goto(ORIGIN + path, { waitUntil: 'domcontentloaded' });
    await page
      .waitForFunction(() => (document.querySelector('#root')?.innerText.trim().length ?? 0) > 20, null, { timeout: 20_000 })
      .catch(() => problems.push('faqja mbeti e zbrazët'));
    await page.waitForTimeout(1500);
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (extra > 1) problems.push(`faqja del ${extra} px jashtë ekranit të telefonit`);
  } catch (error) {
    problems.push(error.message);
  } finally {
    await context.close();
  }
  return problems;
}

let browser;
try {
  await waitForServer();
  browser = await openBrowser();
  const results = await Promise.all(PAGES.map(async (path) => [path, await checkPage(browser, path)]));
  for (const [path, problems] of results) {
    console.log(problems.length ? `GABIM  ${path}\n       ${problems.join('\n       ')}` : `OK     ${path}`);
    if (problems.length) process.exitCode = 1;
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await browser?.close();
  server.kill();
}
