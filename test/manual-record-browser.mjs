// Optional real browser test. Dependencies and browser live outside the app.
import assert from "node:assert/strict";

const { chromium } = await import(process.env.PLAYWRIGHT_CORE_MODULE);
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_EXECUTABLE,
  args: JSON.parse(process.env.CHROMIUM_ARGS || "[]"),
  headless: true,
});
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(10000);
  await page.route("**/*", route =>
    new URL(route.request().url()).hostname === "127.0.0.1" ? route.continue() : route.abort()
  );
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("http://127.0.0.1:38168/test/manual-record-browser.html");
  const account = page.locator('button[aria-haspopup="listbox"]').last();
  const amount = page.locator('input[inputmode="numeric"]');
  const choose = async name => {
    await account.click();
    await page.locator('[role="listbox"]').getByText(name, { exact: true }).click();
  };
  await choose("BRL");
  await amount.fill("123456");
  assert.equal(await amount.inputValue(), "1.234,56");
  await choose("USD");
  assert.equal(await amount.inputValue(), "");
  await amount.fill("123456");
  assert.equal(await amount.inputValue(), "1,234.56");
  await choose("USD 2");
  assert.equal(await amount.inputValue(), "1,234.56");
  await choose("BRL");
  assert.equal(await amount.inputValue(), "");
  await choose("USD");
  await amount.fill("123456");
  await page.getByText("Select financial concept...", { exact: true }).click();
  await page.locator('[role="listbox"]').getByText("Synthetic Income", { exact: true }).click();
  await page.locator("form").evaluate(form => {
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });
  await page.waitForFunction(() => window.calls === 1);
  assert.equal(await page.evaluate(() => window.calls), 1);
  assert.equal(await page.getByRole("button", { name: "Fechar" }).count(), 0);
  await page.keyboard.press("Escape");
  await page.locator("[role=dialog]").evaluate(dialog => dialog.click());
  assert.equal(await page.evaluate(() => window.closeCount || 0), 0);
  assert.deepEqual(await page.evaluate(() => JSON.parse(JSON.stringify(window.record))), {
    amount: 1234.56,
    date: await page.locator('input[type=date]').inputValue(),
    financialConceptId: "concept",
    availabilityAccountId: "b",
    description: "Synthetic Income",
  });
  await page.evaluate(() => window.settle({ message: "Created" }));
  await page.waitForFunction(() => window.closeCount === 1);
  assert.equal(await page.evaluate(() => window.calls), 1);
  assert.deepEqual(errors, []);
  console.log("PASS: actual currency switch, same-symbol preservation, single submit and confirmed close.");
} finally {
  await browser.close();
}
