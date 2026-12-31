import { chromium } from "playwright";
import assert from "node:assert/strict";

function pv(g, fcf, r, terminal, years) {
  let sum = 0;
  for (let t = 1; t <= years; t++) sum += fcf * (1 + g) ** t / (1 + r) ** t;
  return sum + fcf * (1 + g) ** years * (1 + terminal) / (r - terminal) / (1 + r) ** years;
}
function solve(price, fcf, r, terminal, years) {
  let lo = -0.9, hi = 0.25;
  while (pv(hi, fcf, r, terminal, years) < price && hi < 10) hi = Math.min(hi * 2 + 0.25, 10);
  assert.ok(price >= pv(lo, fcf, r, terminal, years) && price <= pv(hi, fcf, r, terminal, years));
  for (let i = 0; i < 120; i++) {
    const mid = (lo + hi) / 2;
    if (pv(mid, fcf, r, terminal, years) < price) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2 * 100;
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
try {
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  const expected = solve(100, 5, 0.10, 0.03, 10);
  const output = await page.locator("#out").innerText();
  assert.match(output, /^Implied FCF growth:/);
  assert.ok(Math.abs(Number(output.match(/(-?\d+\.\d+)%/)[1]) - expected) < 0.011);

  await page.locator("#r").fill("3");
  assert.match(await page.locator("#out").innerText(), /Discount rate must exceed terminal growth|Check inputs/);
  await page.locator("#r").fill("10");
  await page.locator("#y").fill("0");
  assert.match(await page.locator("#out").innerText(), /Check inputs/);
  await page.locator("#y").fill("10");
  await page.locator("#pr").fill("");
  assert.match(await page.locator("#out").innerText(), /Complete every input/);
  await page.locator("#pr").fill("1000000000000");
  assert.match(await page.locator("#out").innerText(), /No implied growth solution/);
  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(await page.locator("#out").isVisible());
  console.log("Reverse DCF smoke test passed: solver baseline, rate constraint, forecast validation, blank input, out-of-range price, and mobile visibility.");
} finally {
  await browser.close();
}
