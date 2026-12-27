#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { chromium } from "playwright-core";

const ROOT = "/workspace/car-window-parkour";
const DIST = path.join(ROOT, "dist");
const OUT = path.join(ROOT, "captures/stage4-zones");
const CHROME_PATH = "/usr/bin/google-chrome";

fs.mkdirSync(OUT, { recursive: true });

const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png"
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  let filePath = path.join(DIST, urlPath === "/" ? "index.html" : urlPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST, "index.html");
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { "Content-Type": mime[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-webgl",
    "--ignore-gpu-blocklist"
  ]
});

const consoleErrors = [];
const pageErrors = [];

function assert(cond, msg) {
  if (!cond) {
    console.error("[FAIL]", msg);
    process.exitCode = 1;
    throw new Error(msg);
  }
}

try {
  const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 1 });
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => pageErrors.push(String(err)));

  await page.goto(`http://127.0.0.1:${port}/?section=01-suburban-drive&capture=1`, {
    waitUntil: "networkidle"
  });
  await page.waitForFunction(() => Boolean(window.__game), { timeout: 30000 });

  const stepToX = async (targetX) => {
    const st0 = await page.evaluate(() => window.__game.getState());
    const remM = Math.max(0, targetX - st0.carX);
    if (remM <= 0.05) return st0;
    const frames = Math.max(1, Math.round((remM / st0.speedMps) * 60));
    return await page.evaluate((n) => window.__game.step(n, 1 / 60), frames);
  };

  // =========================================================================
  // TEST 1: Stay on POWERLINE into 210m gap -> real WIPEOUT + COMBO LOST + Space Retry!
  // =========================================================================
  // Build an active combo right before the wire break so we verify COMBO LOST
  let st = await stepToX(198);
  await page.keyboard.down("KeyJ"); // Wire surf combo!
  st = await page.evaluate(() => window.__game.step(4, 1 / 60));
  await page.keyboard.up("KeyJ");

  // Capture 01: ~190m approaching wire break (red-white terminal pole + ⚠ WIRE ENDS warning!)
  assert(st.combo.hazardBanner !== null, "Expected hazard banner at ~190m on powerline");
  assert(st.combo.trackStatus.powerline === "warning", "Expected powerline pill = warning at ~190m");
  await page.screenshot({ path: path.join(OUT, "01-wire-warning.png"), type: "png", animations: "disabled" });
  console.log("[01-wire-warning] carX=" + st.carX.toFixed(1) + "m banner=" + st.combo.hazardBanner?.text);

  // Stay on powerline past 210m + 280ms coyote window (~218m) -> must WIPEOUT!
  st = await stepToX(226);
  st = await page.evaluate(() => window.__game.step(14, 1 / 60));
  assert(st.combo.wipedOut === true, "Expected wipedOut === true after staying on wire past 210m");
  assert(st.combo.comboLostOnWipeout === true, "Expected unbanked combo to be shattered (comboLostOnWipeout === true)");
  const overlayVisible = await page.evaluate(() =>
    document.getElementById("wipeout-overlay")?.classList.contains("is-visible")
  );
  assert(overlayVisible === true, "Expected #wipeout-overlay to be visible on wipeout");

  // Capture 06: Wipeout overlay screen
  await page.screenshot({ path: path.join(OUT, "06-wipeout-overlay.png"), type: "png", animations: "disabled" });
  console.log("[06-wipeout-overlay] wipedOut=" + st.combo.wipedOut + " reason=" + st.combo.wipeoutReason + " dist=" + st.combo.distanceM + "m");

  // Press Space to instant-retry!
  await page.keyboard.press("Space");
  st = await page.evaluate(() => window.__game.step(2, 1 / 60));
  assert(st.combo.wipedOut === false, "Expected wipedOut === false after Space retry");
  assert(st.carX < 5, "Expected carX reset near 0m after retry, got " + st.carX);
  console.log("[RETRY OK] Space reset cleanly: carX=" + st.carX.toFixed(2) + "m wipedOut=" + st.combo.wipedOut);

  // =========================================================================
  // TEST 2: Shift down before 210m -> survive wire break & tour all 4 zones!
  // =========================================================================
  st = await stepToX(192);
  // Shift down to GUARDRAIL before 210m
  await page.keyboard.press("ArrowDown");
  st = await stepToX(245);
  assert(st.combo.wipedOut === false, "Expected survival when shifting to guardrail before 210m");
  assert(st.combo.trackStatus.powerline === "gap", "Expected powerline status === gap at 245m");
  await page.screenshot({ path: path.join(OUT, "02-wire-gap-survive.png"), type: "png", animations: "disabled" });
  console.log("[02-wire-gap-survive] carX=" + st.carX.toFixed(1) + "m track=" + st.combo.trackLabel + " wireStatus=" + st.combo.trackStatus.powerline);

  // Zone 2: Commercial Strip (~490m: gas station / overpass & wire break)
  st = await stepToX(510);
  assert(st.combo.zoneId === "commercial", "Expected commercial zone at 492m, got " + st.combo.zoneId);
  assert(st.combo.trackStatus.powerline === "gap", "Expected powerline gap in commercial strip at 492m");
  await page.screenshot({ path: path.join(OUT, "03-commercial-overpass.png"), type: "png", animations: "disabled" });
  console.log("[03-commercial-overpass] carX=" + st.carX.toFixed(1) + "m zone=" + st.combo.zoneLabel);

  // Zone 3: Countryside (~760m: open farm fields, greenhouses, silos, spinning wind turbines, NO rooftops!)
  st = await stepToX(758);
  assert(st.combo.zoneId === "countryside", "Expected countryside zone at 758m, got " + st.combo.zoneId);
  assert(st.combo.trackStatus.rooftop === "gap", "Expected rooftop gap in countryside at 758m");
  await page.screenshot({ path: path.join(OUT, "04-countryside-turbines.png"), type: "png", animations: "disabled" });
  console.log("[04-countryside-turbines] carX=" + st.carX.toFixed(1) + "m zone=" + st.combo.zoneLabel + " roofStatus=" + st.combo.trackStatus.rooftop);

  // Zone 4: River Bridge (~1080m: Steel Warren truss bridge, blue river, NO wires & NO rooftops!)
  st = await stepToX(1080);
  assert(st.combo.zoneId === "bridge", "Expected bridge zone at 1080m, got " + st.combo.zoneId);
  assert(st.combo.trackStatus.powerline === "gap", "Expected powerline gap on bridge at 1080m");
  assert(st.combo.trackStatus.rooftop === "gap", "Expected rooftop gap on bridge at 1080m");
  assert(st.combo.wipedOut === false, "Expected survival on guardrail across River Bridge");
  await page.screenshot({ path: path.join(OUT, "05-river-bridge.png"), type: "png", animations: "disabled" });
  console.log("[05-river-bridge] carX=" + st.carX.toFixed(1) + "m zone=" + st.combo.zoneLabel + " wire=" + st.combo.trackStatus.powerline + " roof=" + st.combo.trackStatus.rooftop);

  assert(consoleErrors.length === 0, "Console errors: " + consoleErrors.join(" | "));
  assert(pageErrors.length === 0, "Page errors: " + pageErrors.join(" | "));
  console.log("\n[ALL ZONE & WIPEOUT TESTS PASSED] 0 console/page errors, 6 captures saved.");
} finally {
  await browser.close();
  server.close();
}
