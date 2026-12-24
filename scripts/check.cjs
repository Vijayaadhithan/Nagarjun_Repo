const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const { services, articles } = require("../lib/business.json");
const base = process.env.PREVIEW_URL || "http://127.0.0.1:3124";
const pages = [
  "/",
  "/about-us/",
  "/services/",
  "/projects/",
  "/contact-us/",
  "/blog/",
  ...[...services, ...articles].map((r) => new URL(r.url).pathname),
];
(async () => {
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  const errors = [];
  try {
    const p = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(9000);
    p.on("pageerror", (e) => {
      errors.push(e.message);
    });
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url() + " " + r.status());
    });
    const go = async (path) => {
      const res = await p.goto(base + path, {
        waitUntil: "load",
        timeout: 30000,
      });
      assert.equal(res.status(), 200);
      await p.waitForSelector("h1");
      await p.evaluate(() => document.fonts.ready);
    };
    await go("/");
    await p.waitForTimeout(400);
    const divider = p.getByRole("slider");
    await divider.press("ArrowRight");
    assert.equal(await divider.inputValue(), "38");
    await p.locator(".caret").click();
    assert.equal(await p.locator(".drop a").count(), 7);
    await p.keyboard.press("Escape");
    await p.locator(".copy a").first().click();
    await p.locator(".canvas").waitFor();
    await p.locator(".serviceList button").nth(2).click();
    assert.equal(
      await p.locator(".layers [aria-pressed=true]").innerText(),
      "Frame",
    );
    for (const b of await p.locator(".layers button").all()) await b.click();
    await p.getByRole("button", { name: "Rotate right" }).click();
    await p
      .locator(".canvas")
      .screenshot({ path: "/private/tmp/nak-model.png" });
    await p.locator(".startHere a").click();
    await p.waitForURL("**/services/#finder");
    await p.locator(".finder select").selectOption("3");
    await p.locator(".matches a").last().click();
    await p.waitForSelector(".checklist");
    assert.equal(
      await p.locator("[name=service]").inputValue(),
      "Property Valuation",
    );
    await p.locator("input[type=checkbox]").first().check();
    assert.match(await p.locator(".checkEnd").innerText(), /1 \/ 4/);
    await p.locator("[name=customer]").fill("Site Test");
    await p.locator("[name=phone]").fill("9999999999");
    await p.locator("[name=location]").fill("Udumalpet");
    await p.locator("[name=email]").fill("test@example.com");
    await p.locator("[name=subject]").fill("Sample enquiry");
    await p.getByRole("button", { name: "Prepare enquiry" }).click();
    const mail = await p.locator(".result a").getAttribute("href");
    assert.ok(
      mail.startsWith("mailto:md@nakarjun.com") &&
        decodeURIComponent(mail).includes("Property Valuation") &&
        decodeURIComponent(mail).includes("Sample enquiry") &&
        decodeURIComponent(mail).includes("test@example.com"),
    );
    await go("/projects/");
    await p.getByRole("button", { name: "Commercial" }).click();
    await p.getByText("Office frontage").waitFor();
    await p.setViewportSize({ width: 390, height: 844 });
    await p.locator(".toggle").click();
    await p.locator("nav a").first().click();
    await p.locator(".language").click();
    await p.waitForURL("**/ta/");
    console.log(
      "Passed comparison, navigation, layer controls, finder, checklist, email draft, gallery and language switch.",
    );
    for (const lang of ["", "/ta"]) {
      for (const route of pages) {
        const path = lang + route;
        await go(path);
        if (services.some((r) => new URL(r.url).pathname === route)) {
          const service = services.find(
            (r) => new URL(r.url).pathname === route,
          );
          assert.equal(await p.locator("#scope .point").count(), 6, path);
          assert.equal(
            await p.locator("#process li").count(),
            service.name === "Architectural Design" ? 4 : 6,
            path,
          );
          assert.equal(
            await p.locator(".chapter:not(:visible)").count(),
            0,
            path,
          );
          const count = await p.locator(".faq ~ details").count();
          assert.equal(count, service.faqs.length);
          if (count > 0)
            await p.locator(".faq ~ details summary").first().click();
        }
        if (route === "/services/")
          assert.equal(await p.locator(".directoryGrid li").count(), 36);
        if (route === "/about-us/")
          assert.equal(await p.locator(".principle").count(), 4);
        const paragraphs = await p.locator("main p").allTextContents();
        const long = paragraphs.filter((t) => t.length > 75);
        assert.equal(
          new Set(long).size,
          long.length,
          "Duplicate paragraphs " + path,
        );
        const missing = await p
          .locator('a[href^="#"]')
          .evaluateAll((links) =>
            links
              .map((a) => a.hash)
              .filter((hash) => !document.getElementById(hash.slice(1))),
          );
        assert.deepEqual(missing, [], path);
        const broken = await p
          .locator('a[href^="/"]')
          .evaluateAll((links) =>
            links.map((a) => new URL(a.href).pathname.replace(/^\/ta\//, "/")),
          );
        assert.ok(
          broken.every((t) => pages.includes(t)),
          path + ": " + broken.filter((t) => !pages.includes(t)),
        );
        const logos = await p
          .locator(".brand img")
          .evaluateAll((imgs) =>
            imgs.map((img) => [
              img.getAttribute("src"),
              img.naturalWidth,
              img.naturalHeight,
            ]),
          );
        assert.deepEqual(
          logos,
          Array(2).fill(["/nakarjun-logo.jpg", 1600, 452]),
          path,
        );
        for (const width of [320, 390, 768, 1081, 1090, 1251, 1440]) {
          await p.setViewportSize({ width, height: 870 });
          const { contentWidth, wrapped } = await p.evaluate(() => {
            const contentWidth = Math.max(
              document.body.scrollWidth,
              document.querySelector("header").scrollWidth,
            );
            const wrapped = Array.from(
              document.querySelectorAll(".navitem > a"),
            )
              .filter(
                (link) =>
                  link.clientHeight >
                  parseFloat(getComputedStyle(link).lineHeight) + 1,
              )
              .map((link) => link.textContent);
            return { contentWidth, wrapped };
          });
          if (contentWidth > width + 1 || wrapped.length)
            errors.push({ path, width, contentWidth, wrapped });
        }
      }
      console.log("Verified 15 routes in", lang || "en");
    }
    console.log("Issues", errors);
    assert.equal(errors.length, 0);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
