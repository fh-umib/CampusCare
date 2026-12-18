// Opens the built website in headless Edge and saves two screenshots.
// Usage, from the main folder, after checks\build_site.cmd:  node checks/view_site.mjs /muzeu/kampusi [seconds to wait]
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { chromium } from '../site/node_modules/playwright/index.mjs';

const path = process.argv[2] ?? '/muzeu/kampusi';
const wait = Number(process.argv[3] ?? 3) * 1000;
const url = 'http://127.0.0.1:4199';
const server = spawn(process.execPath, ['../node_modules/vite/bin/vite.js', 'preview', '--configLoader', 'runner', '--host', '127.0.0.1', '--port', '4199', '--strictPort'], { cwd: 'site/frontend', stdio: 'ignore' });
let browser;
let failed = false;
try {
  for (let i = 0; i < 40; i += 1) {
    try { await fetch(url); break; } catch { await new Promise((r) => setTimeout(r, 250)); }
  }
  mkdirSync('work/web', { recursive: true });
  browser = await chromium.launch({ channel: 'msedge', args: ['--enable-unsafe-swiftshader'] });
  for (const [name, width, height] of [['desktop', 1440, 900], ['phone', 375, 812]]) {
    const page = await browser.newPage({ viewport: { width, height } });
    page.on('pageerror', (e) => { failed = true; console.log(name, 'PAGE ERROR', e.message); });
    page.on('console', (m) => { if (m.type() === 'error') console.log(name, 'console error:', m.text()); });
    await page.goto(url + path, { waitUntil: 'load' });
    await page.waitForTimeout(wait);
    await page.screenshot({ path: `work/web/${name}.png`, fullPage: true });
    console.log(name, 'saved, title:', await page.title());
    await page.close();
  }
} catch (e) { failed = true; console.log(String(e)); } finally {
  await browser?.close();
  server.kill();
}
process.exit(failed ? 1 : 0);
