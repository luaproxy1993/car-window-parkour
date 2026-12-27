#!/usr/bin/env node
// Stage 5 car-roof parkour verification (Playwright headless Chromium, SwiftShader).
// Fast stepping: __game.step(n) only renders the last frame of each batch.
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { chromium } from "playwright-core";

const ROOT = "/workspace/car-window-parkour";
const DIST = path.join(ROOT, "dist");
const OUT = path.join(ROOT, "captures/stage5-car-roof");
fs.mkdirSync(OUT, { recursive: true });

const mime = { ".html": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".png": "image/png" };
const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  let f = path.join(DIST, urlPath === "/" ? "index.html" : urlPath);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(DIST, "index.html");
  res.writeHead(200, { "Content-Type": mime[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"]
});

const consoleErrors = [];
const pageErrors = [];
let failures = 0;
function check(cond, msg) {
  if (!cond) {
    failures++;
    console.error("[FAIL]", msg);
  } else {
    console.log("[OK]", msg);
  }
}

const fmt = (s) =>
  "x=" + s.carX.toFixed(1) + " wx=" + s.pose.worldX.toFixed(1) + " " + s.combo.trackLabel +
  " y=" + s.pose.y.toFixed(2) + " anim=" + s.pose.trickAnim + " ride=" + s.pose.ridingVehicleId +
  " wipe=" + s.combo.wipedOut + " score=" + s.combo.score + " base=" + s.combo.basePoints +
  " tricks=[" + s.combo.activeTricks.join("+") + "]";

async function fresh() {
  // Fresh page per scenario so a slow capture can never block the next navigation.
  if (page) await page.close().catch(() => {});
  page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 1 });
  page.setDefaultTimeout(60000);
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });
  page.on("pageerror", (e) => pageErrors.push(String(e)));
  cdp = await page.context().newCDPSession(page);
  await page.goto("http://127.0.0.1:" + port + "/?section=01-suburban-drive&capture=1", { waitUntil: "load", timeout: 60000 });
  await page.waitForFunction(() => Boolean(window.__game));
}
async function stepToX(targetX, chunk = 30) {
  let s = await state();
  while (s.carX < targetX - 0.05 && !s.combo.wipedOut) {
    const frames = Math.max(1, Math.round(((targetX - s.carX) / s.speedMps) * 60));
    s = await step(Math.min(frames, chunk));
  }
  return s;
}
async function press(key) {
  await page.keyboard.press(key);
  await page.waitForTimeout(40);
}
let page = null;
let cdp = null;
const state = () => page.evaluate(() => window.__game.getState());
const step = (n) => page.evaluate((k) => window.__game.step(k, 1 / 60), n);
async function shot(name) {
  await step(1); // ensure a fresh render
  // Let short HUD CSS fades (e.g. the hazard banner hiding once safely on a car) settle.
  await page.waitForTimeout(700);
  const t0 = Date.now();
  // Raw CDP capture: avoids Playwright's screenshot stability waits.
  const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, name), Buffer.from(data, "base64"));
  console.log("   (shot " + name + " took " + (Date.now() - t0) + "ms)");
}

const scoreOf = (s) => s.combo.score + s.combo.basePoints * Math.max(1, s.combo.multiplier);
const nearRoofs = (s, r = 12) =>
  s.roofs.filter((v) => v.xMax > s.pose.worldX - r && v.xMin < s.pose.worldX + r)
    .map((v) => v.id + ":" + v.kind + "[" + v.xMin.toFixed(1) + "," + v.xMax.toFixed(1) + "]").join(" ");

try {
  // ------------------------------------------------------------------
  // 0) Passive: doing nothing on the ending wire still WIPES OUT
  // ------------------------------------------------------------------
  await fresh();
  let s = await stepToX(226);
  s = await step(10);
  check(s.combo.wipedOut === true, "passive: no input past 210m wire end -> wipedOut (" + fmt(s) + ")");

  // ------------------------------------------------------------------
  // a) Active WIRE-TO-CAR DROP with Down inside the wire break / coyote
  // ------------------------------------------------------------------
  await fresh();
  s = await stepToX(206);
  await press("ArrowDown");
  let sawDrop = false;
  let dropShot = false;
  let maxFrameMs = 0;
  for (let i = 0; i < 70; i++) {
    const t0 = Date.now();
    s = await step(1);
    maxFrameMs = Math.max(maxFrameMs, Date.now() - t0);
    if (s.pose.ridingVehicleId && s.combo.activeTricks.some((t) => t.includes("WIRE-TO-CAR DROP"))) sawDrop = true;
    if (!dropShot && s.pose.ridingVehicleId && s.carX > 211) {
      for (let k = 0; k < 26 && (await state()).pose.ridingVehicleId; k++) await step(1);
      await shot("01-wire-to-car-drop.png");
      dropShot = true;
      console.log("   [shot 01]", fmt(s), "| roofs:", nearRoofs(s));
    }
    if (s.carX > 236) break;
  }
  check(sawDrop, "a) ArrowDown near the wire break lands WIRE-TO-CAR DROP on a car roof");
  check(s.combo.wipedOut === false, "a) survived the 210-295m wire gap (" + fmt(s) + ")");
  check(maxFrameMs < 2000, "a) no render stall while landing on car roof (max frame " + maxFrameMs + "ms)");

  // Also verify Down inside the 280ms coyote window after the wire end works
  await fresh();
  s = await stepToX(211.5);
  await press("KeyS");
  let coyoteDrop = false;
  for (let i = 0; i < 40; i++) {
    s = await step(1);
    if (s.pose.ridingVehicleId) coyoteDrop = true;
    if (s.carX > 232) break;
  }
  console.log("   coyote-window S:", fmt(s));
  check(s.combo.wipedOut === false, "a2) S during/after wire end avoids wipeout (drop=" + coyoteDrop + ")");

  // ------------------------------------------------------------------
  // b) GUARDRAIL -> car roof during a wire gap, then c) chain hops
  // ------------------------------------------------------------------
  await fresh();
  // Down within 60m of the break dives to a car, so shift to the guardrail before the warning zone.
  s = await stepToX(140);
  await press("ArrowDown"); // shift to guardrail before the break
  s = await stepToX(222);
  check(s.combo.trackLabel === "GUARDRAIL" && !s.combo.wipedOut, "b) on guardrail inside wire gap (" + fmt(s) + ")");

  let hopped = false;
  let hopKey = "";
  for (let attempt = 0; attempt < 40 && !hopped; attempt++) {
    s = await state();
    const wx = s.pose.worldX;
    const cand = s.roofs.find((v) => v.xMax > wx - 6 && v.xMin < wx + 7);
    if (cand && s.combo.trackLabel === "GUARDRAIL") {
      hopKey = attempt % 2 === 0 ? "ArrowUp" : "Space";
      await press(hopKey);
      for (let i = 0; i < 30; i++) {
        s = await step(1);
        if (s.pose.ridingVehicleId) { hopped = true; break; }
      }
      console.log("   hop attempt", attempt, hopKey, "cand", cand.id + ":" + cand.kind, fmt(s));
    } else {
      s = await step(3);
    }
    if (s.carX > 292 || s.combo.wipedOut) break;
  }
  check(hopped && s.pose.ridingVehicleId !== null, "b) GUARDRAIL -> car roof during wire gap enters CAR_ROOF (ridingVehicleId !== null)");
  check(s.combo.trackLabel === "CAR ROOF", "b) HUD track label CAR ROOF (" + s.combo.trackLabel + ", car=" + s.combo.carStatus + ")");
  if (hopped) {
    await step(6);
    await shot("02-car-roof-surf-gap.png");
    console.log("   [shot 02]", fmt(await state()), "| roofs:", nearRoofs(await state()));
  }

  // c) chain CAR-TO-CAR HOP and/or CAR-TO-WIRE LAUNCH
  let chained = false;
  let launched = false;
  let surfShot = false;
  const before = scoreOf(await state());
  for (let attempt = 0; attempt < 30 && !(chained && launched); attempt++) {
    s = await state();
    if (s.combo.wipedOut) break;
    if (s.pose.ridingVehicleId) {
      const wx = s.pose.worldX;
      if (!chained) {
        const other = s.roofs.find((v) => v.id !== s.pose.ridingVehicleId && v.xMax > wx - 11 && v.xMin < wx + 11);
        if (other) {
          const from = s.pose.ridingVehicleId;
          await press(attempt % 2 ? "KeyJ" : "Space");
          let shotDone = false;
          for (let i = 0; i < 30; i++) {
            s = await step(1);
            if (s.combo.activeTricks.includes("CAR-TO-CAR HOP!") && s.pose.ridingVehicleId && s.pose.ridingVehicleId !== from) {
              chained = true;
              if (!shotDone) {
                // Landed on the next car: let the landing burst ring fade, then capture while still riding.
                for (let k = 0; k < 26 && (await state()).pose.ridingVehicleId; k++) await step(1);
                if ((await state()).pose.ridingVehicleId) {
                  await shot("03-car-to-car-hop.png"); shotDone = true; console.log("   [shot 03]", fmt(await state()));
                }
              }
              break;
            }
          }
          console.log("   car-to-car attempt from", from, "->", other.id, fmt(s));
          continue;
        }
      } else if (!launched && s.combo.trackStatus.powerline !== "gap") {
        await press("ArrowUp");
        for (let i = 0; i < 40; i++) {
          s = await step(1);
          if (s.combo.activeTricks.includes("CAR-TO-WIRE LAUNCH!")) { launched = true; break; }
        }
        console.log("   car-to-wire attempt", fmt(s));
        continue;
      }
      if (!surfShot) surfShot = true;
    }
    s = await step(3);
    if (s.carX > 440) break;
  }
  // If the wire never came back while riding, ride forward until it does and launch
  if (chained && !launched) {
    for (let i = 0; i < 400 && !launched; i++) {
      s = await state();
      if (s.combo.wipedOut || s.carX > 446) break;
      if (s.pose.ridingVehicleId && s.combo.trackStatus.powerline === "active") {
        await press("KeyW");
        for (let k = 0; k < 40; k++) {
          s = await step(1);
          if (s.combo.activeTricks.includes("CAR-TO-WIRE LAUNCH!")) { launched = true; break; }
        }
        console.log("   car-to-wire late attempt", fmt(s));
      } else if (!s.pose.ridingVehicleId && s.combo.trackLabel === "GUARDRAIL" && s.combo.trackStatus.powerline === "gap") {
        const wx = s.pose.worldX;
        if (s.roofs.some((v) => v.xMax > wx - 6 && v.xMin < wx + 7)) {
          await press("ArrowUp");
          await step(26);
        } else s = await step(3);
      } else s = await step(3);
    }
  }
  const after = scoreOf(await state());
  check(chained, "c) CAR-TO-CAR HOP chained onto another car roof");
  check(launched, "c) CAR-TO-WIRE LAUNCH from car roof back to powerline");
  check(after > before, "c) chaining scored combo points (" + before + " -> " + after + ")");
  if (!fs.existsSync(path.join(OUT, "03-car-to-car-hop.png"))) console.log("   (no 03 shot)");

  // ------------------------------------------------------------------
  // d) Ride a car roof across the River Bridge (960-1280m), no wire & no roof
  // ------------------------------------------------------------------
  await fresh();
  s = await stepToX(140);
  await press("ArrowDown");
  s = await stepToX(905);
  check(!s.combo.wipedOut && s.combo.trackLabel === "GUARDRAIL", "d) reached bridge approach on guardrail (" + fmt(s) + ")");
  let bridgeRide = false;
  let rodeAcross = false;
  let bridgeShot = false;
  let downFromCar = false;
  for (let i = 0; i < 3000; i++) {
    s = await state();
    if (s.combo.wipedOut) break;
    if (s.pose.ridingVehicleId) {
      if (s.carX >= 960) bridgeRide = true;
      if (bridgeRide && !bridgeShot && s.carX > 1040) {
        for (let k = 0; k < 26 && (await state()).pose.ridingVehicleId; k++) await step(1);
        s = await state();
        if (!s.pose.ridingVehicleId) continue;
        await shot("04-bridge-car-roof.png");
        bridgeShot = true;
        console.log("   [shot 04]", fmt(s), "zone=" + s.combo.zoneId, "wire=" + s.combo.trackStatus.powerline, "roof=" + s.combo.trackStatus.rooftop, "| roofs:", nearRoofs(s));
        check(s.combo.zoneId === "bridge" && s.combo.trackStatus.powerline === "gap" && s.combo.trackStatus.rooftop === "gap", "d) on bridge both wire and roof are absent while riding car");
      }
      if (s.carX > 1215) {
        rodeAcross = true;
        // S / Down from CAR_ROOF drops to GUARDRAIL
        await press("ArrowDown");
        s = await step(8);
        downFromCar = s.pose.ridingVehicleId === null && s.combo.trackLabel === "GUARDRAIL";
        console.log("   down from car:", fmt(s));
        break;
      }
      // keep riding: chain to the next car before this one slides away
      const wx = s.pose.worldX;
      const other = s.roofs.find((v) => v.id !== s.pose.ridingVehicleId && v.xMax > wx - 10 && v.xMin < wx + 10);
      if (other && i % 20 === 0) { await press("Space"); s = await step(24); } else s = await step(2);
      continue;
    }
    if (s.combo.trackLabel === "GUARDRAIL") {
      const wx = s.pose.worldX;
      if (s.roofs.some((v) => v.xMax > wx - 6 && v.xMin < wx + 7)) {
        await press("ArrowUp");
        s = await step(26);
        continue;
      }
    }
    s = await step(3);
    if (s.carX > 1270) break;
  }
  check(bridgeRide, "d) rode a car roof on the River Bridge");
  check(rodeAcross, "d) stayed on car roofs across the bridge past 1215m without wipeout (" + fmt(await state()) + ")");
  check(downFromCar, "d) Down from CAR_ROOF drops to GUARDRAIL");

  check(consoleErrors.length === 0, "0 console errors " + consoleErrors.join(" | "));
  check(pageErrors.length === 0, "0 page errors " + pageErrors.join(" | "));
  console.log(failures === 0 ? "\n[ALL CAR ROOF PARKOUR TESTS PASSED]" : "\n[CAR ROOF PARKOUR TESTS FAILED: " + failures + "]");
  if (failures) process.exitCode = 1;
} finally {
  await browser.close();
  server.close();
}
