const { chromium } = require("playwright-core");
(async () => {
  const browser = await chromium.launch({
    executablePath:
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage();
    p.on("pageerror", (err) => console.log(err.message));
    p.on("console", (e) => {
      if (e.type() === "error") console.log(e.text().slice(0, 200));
    });
    for (const arg of process.argv.slice(2)) {
      const [w, h, route, selector = ""] = arg.split(",");
      await p.setViewportSize({ width: +w, height: +h });
      await p.goto(
        (process.env.PREVIEW_URL || "http://127.0.0.1:3125") + "/" + route,
        {
          waitUntil: "networkidle",
          timeout: 45000,
        },
      );
      if (selector) await p.locator(selector).first().scrollIntoViewIfNeeded();
      await p.waitForTimeout(1750);
      console.log(
        arg,
        await p.title(),
        await p.evaluate(() => [
          document.body.scrollWidth,
          document.querySelector(".copy h1")?.getBoundingClientRect().height,
          document.querySelector(".model canvas")?.width,
        ]),
      );
      await p.screenshot({ path: "/private/tmp/nak-" + w + ".png" });
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
