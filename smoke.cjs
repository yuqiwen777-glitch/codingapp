const { chromium } = require("playwright-core"),
  http = require("http"),
  fs = require("fs"),
  path = require("path"),
  assert = require("node:assert/strict");
const n = "codingapp",
  root = path.resolve(
    __dirname,
    ...(["codingapp", "healthy-life"].includes(n) ? ["docs"] : []),
  );
const server = http.createServer((req, res) => {
  const p = path.join(
    root,
    new URL(req.url, "http://localhost").pathname.replace(/\/$/, "/index.html"),
  );
  if (!p.startsWith(root + path.sep) || !fs.existsSync(p))
    return res.writeHead(404).end();
  res.setHeader(
    "Content-Type",
    { ".html": "text/html", ".css": "text/css", ".js": "text/javascript" }[
      path.extname(p)
    ] || "text/plain",
  );
  res.end(fs.readFileSync(p));
});
server.listen(0, "127.0.0.1", async () => {
  const b = await chromium.launch({ channel: "msedge" });
  try {
    const p = await b.newPage();
    p.on("pageerror", (e) => console.error(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 250));
    });
    p.setDefaultTimeout(5500);
    p.on("dialog", (d) => d.accept());
    const go = () =>
      p.goto(process.argv[3] || "http://127.0.0.1:" + server.address().port);
    const click = (s) => p.getByText(s, { exact: true }).first().click(),
      fill = (s, t) => p.locator(s).first().fill(t);
    await go();
    if (n === "codingapp") {
      for (const [lang, name, src, score] of [
        [
          "SQL",
          "条件查询",
          "select name from employees where 5000 < salary",
          "2 / 2",
        ],
        [
          "Python",
          "两数之和",
          "def add_numbers(a,b):\n    return b+a",
          "4 / 4",
        ],
        ["Python", "两数之和", "def add_numbers(a,b):\n    return 8", "1 / 4"],
      ]) {
        await p
          .getByText(lang, { exact: true })
          .locator("..")
          .getByRole("button")
          .click();
        await click(name);
        await fill("textarea", src);
        await click("运行测试");
        await p.waitForFunction(
          () =>
            !document.body.innerText.includes("正在加载") &&
            !document.body.innerText.includes("停止"),
          null,
          { timeout: 50000 },
        );
        const out = await p.locator("[aria-live=polite]").last().innerText();
        console.log(out.slice(0, 300));
        assert(out.includes(score));
        await go();
      }
    }
    await p.setViewportSize({ width: 390, height: 840 });
    await p.waitForTimeout(400);
    console.log(
      "width",
      await p.evaluate(() => document.documentElement.scrollWidth),
    );
    console.log(n, "passed");
  } finally {
    await b.close();
    server.close();
  }
});
