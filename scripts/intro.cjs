const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict");
const base = process.env.PREVIEW_URL || "http://localhost:3000";
(async () => {
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const errors = [];
    for (let w of [1440, 390]) {
      const p = await browser.newPage({
        viewport: { width: w, height: w === 390 ? 844 : 880 },
      });
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (e) => {
        if (["error", "warning"].includes(e.type()))
          console.log(e.text().slice(0, 150));
      });
      await p.addInitScript(() => {
        window.track = [];
        let started;
        function sample() {
          const intro = document.querySelector(".introMark");
          const nav = document.querySelector("header .brand img");
          if (intro && nav) {
            let a = intro.getBoundingClientRect(),
              b = nav.getBoundingClientRect();
            if (a.width > 0) {
              started ??= performance.now();
              window.track.push([
                Math.round(performance.now() - started),
                Math.round(a.x - b.x),
                Math.round(a.y - b.y),
                Math.round(a.width - b.width),
              ]);
            }
          }
          // A cold network load can take longer than the entire animation.
          if (
            document.readyState === "loading" ||
            document.documentElement?.hasAttribute("data-opening")
          )
            requestAnimationFrame(sample);
        }
        requestAnimationFrame(sample);
      });
      await p.goto(base + "/", {
        waitUntil: "domcontentloaded",
        timeout: 45000,
      });
      await p.waitForSelector("html[data-opening] .intro", { timeout: 3000 });
      await p.waitForFunction(
        () =>
          getComputedStyle(document.querySelector(".introWord")).opacity > 0.94,
        null,
        { timeout: 4800 },
      );
      const offsets = await p
        .locator(".introStroke")
        .evaluateAll((paths) =>
          paths.map((path) => path.getAttribute("stroke-dashoffset")),
        );
      assert.deepEqual(
        offsets,
        ["0", "0", "0"],
        "Reveal all three letters before handoff",
      );
      await p.screenshot({ path: "/private/tmp/nak-open" + w + ".png" });
      await p.waitForSelector("html:not([data-opening])", { timeout: 4000 });
      console.log(
        w,
        await p.evaluate(() => [
          track[0],
          track.at(-1),
          getComputedStyle(document.querySelector("header .brand")).visibility,
          document.querySelector(".hero .copy").style.cssText,
        ]),
      );
      const last = await p.evaluate(() => window.track.at(-1));
      assert.ok(
        last.slice(1).every((v) => Math.abs(v) < 3),
        "Logo must land on the header mark",
      );
      await p.waitForTimeout(1100);
      await p.screenshot({ path: "/private/tmp/nak-end" + w + ".png" });
      await p.reload({ waitUntil: "load" });
      assert.equal(await p.locator(".intro").isVisible(), false);
      await p.evaluate(() => sessionStorage.clear());
      await p.reload({ waitUntil: "load" });
      await p
        .locator(".intro")
        .click({ position: { x: 24, y: 24 }, timeout: 2200 });
      await p.waitForTimeout(90);
      assert.equal(await p.locator(".intro").isVisible(), false);
      await p.evaluate(() => sessionStorage.clear());
      await p.emulateMedia({ reducedMotion: "reduce" });
      await p.reload({ waitUntil: "load" });
      assert.equal(await p.locator(".intro").isVisible(), false);
      await p.close();
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
