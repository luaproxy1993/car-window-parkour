import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { chromium } from "playwright-core";

const ROOT = "/workspace/car-window-parkour";
const DIST = path.join(ROOT, "dist");
const OUT = path.join(ROOT, "captures/stage3-combo");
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
let maxMultiplier = 0;
let maxSpecial = 0;
let specialTriggered = false;
const allTricksSeen = new Set();

try {
  const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 1 });
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => pageErrors.push(String(err)));

  // Open in PLAY mode (no autopilot=1), with capture=1 so we drive deterministic 60fps steps
  await page.goto(`http://127.0.0.1:${port}/?section=01-suburban-drive&capture=1`, {
    waitUntil: "networkidle"
  });
  await page.waitForFunction(() => Boolean(window.__game), { timeout: 30000 });

  const stepFrames = async (frames) => {
    const st = await page.evaluate((n) => window.__game.step(n, 1 / 60), frames);
    if (st.combo.multiplier > maxMultiplier) maxMultiplier = st.combo.multiplier;
    if (st.combo.specialMeter > maxSpecial) maxSpecial = st.combo.specialMeter;
    if (st.combo.specialActive) specialTriggered = true;
    for (const tr of st.combo.activeTricks) allTricksSeen.add(tr);
    return st;
  };

  const tapKey = async (code, holdFrames = 3) => {
    await page.keyboard.down(code);
    await stepFrames(holdFrames);
    await page.keyboard.up(code);
  };

  // --- Frame 1: t = 0.00s -> 0.20s (Snap Grind onto Passing Truck / Wire) ---
  await tapKey("KeyJ", 3);
  let st = await stepFrames(6);
  await page.screenshot({ path: path.join(OUT, "t0.00.png"), type: "png" });
  console.log("[0.00] tricks:", st.combo.activeTricks, "mult:", st.combo.multiplier, "special:", Math.round(st.combo.specialMeter));

  // --- Frame 2: t = 0.80s (Jump + Up + Flip -> Sky Backflip + Superman Dive mid-air!) ---
  await tapKey("Space", 2);
  await stepFrames(8);
  await page.keyboard.down("ArrowUp");
  await tapKey("KeyK", 3);
  await page.keyboard.up("ArrowUp");
  await stepFrames(12);
  await page.keyboard.down("ArrowRight");
  await tapKey("KeyK", 3);
  await page.keyboard.up("ArrowRight");
  st = await stepFrames(8);
  await page.screenshot({ path: path.join(OUT, "t0.80.png"), type: "png" });
  console.log("[0.80] tricks:", st.combo.activeTricks, "mult:", st.combo.multiplier, "special:", Math.round(st.combo.specialMeter));

  // --- Frame 3: t = 1.60s (Magnetic Grind Snap + Left/Right Grind Swap + Overpass/Traffic) ---
  await stepFrames(22);
  await tapKey("KeyJ", 3);
  await stepFrames(10);
  await tapKey("ArrowRight", 2);
  await stepFrames(10);
  await tapKey("KeyK", 2); // Manual Slide bridge!
  st = await stepFrames(8);
  await page.screenshot({ path: path.join(OUT, "t1.60.png"), type: "png" });
  console.log("[1.60] tricks:", st.combo.activeTricks, "mult:", st.combo.multiplier, "special:", Math.round(st.combo.specialMeter));

  // --- Frame 4: t = 2.40s (Vault + Corkscrew + Fill Special to 100% -> TRIGGER SPECIAL COMBO!) ---
  await tapKey("Space", 2);
  await stepFrames(8);
  await page.keyboard.down("ArrowLeft");
  await tapKey("KeyK", 3);
  await page.keyboard.up("ArrowLeft");
  await stepFrames(8);
  await tapKey("KeyK", 3);
  await stepFrames(6);
  // Trigger STYLE (L) for SPECIAL COMBO!
  await tapKey("KeyL", 4);
  st = await stepFrames(12);
  await page.screenshot({ path: path.join(OUT, "t2.40.png"), type: "png" });
  console.log("[2.40] tricks:", st.combo.activeTricks, "mult:", st.combo.multiplier, "specialActive:", st.combo.specialActive, "special:", Math.round(st.combo.specialMeter));

  // --- Frame 5: t = 3.20s (Shift down to Guardrail / Truck Grind + Gas Station / Crane) ---
  await stepFrames(34);
  await tapKey("ArrowDown", 2);
  await stepFrames(8);
  await tapKey("KeyJ", 3);
  st = await stepFrames(8);
  await page.screenshot({ path: path.join(OUT, "t3.20.png"), type: "png" });
  console.log("[3.20] tricks:", st.combo.activeTricks, "mult:", st.combo.multiplier, "special:", Math.round(st.combo.specialMeter));

  // --- Frame 6: t = 4.00s (Land & Bank Huge Combo so SCORE + BANKED banner show!) ---
  await tapKey("Space", 2);
  await stepFrames(36);
  // Let 1.4s grace window expire to bank the combo!
  st = await stepFrames(96);
  await page.screenshot({ path: path.join(OUT, "t4.00.png"), type: "png" });
  console.log("[4.00] score:", st.combo.score, "best:", st.combo.bestCombo, "banked:", st.combo.bankedBanner);

  // Also test on-screen touch button click works (JUMP button)
  await page.click('[data-action="jump"]');
  const stAfterClick = await stepFrames(6);

  console.log("\n=== PLAYABLE COMBO SMOKE SUMMARY ===");
  console.log("autopilot:", st.autopilot);
  console.log("maxMultiplier:", maxMultiplier);
  console.log("maxSpecial:", Math.round(maxSpecial));
  console.log("specialTriggered:", specialTriggered);
  console.log("finalScore:", st.combo.score);
  console.log("bestCombo:", st.combo.bestCombo);
  console.log("onScreenJumpWorked:", stAfterClick.combo.multiplier >= 1);
  console.log("tricksSeen:", [...allTricksSeen].join(" | "));
  console.log("consoleErrors:", consoleErrors.length, "pageErrors:", pageErrors.length);

  if (consoleErrors.length > 0) throw new Error("Console errors: " + consoleErrors.join(" | "));
  if (pageErrors.length > 0) throw new Error("Page errors: " + pageErrors.join(" | "));
  if (maxMultiplier < 4) throw new Error("Expected maxMultiplier >= 4, got " + maxMultiplier);
  if (st.combo.score <= 0) throw new Error("Expected banked score > 0, got " + st.combo.score);
  if (maxSpecial < 80) throw new Error("Expected special meter to rise, got " + maxSpecial);
} finally {
  await browser.close();
  server.close();
}
