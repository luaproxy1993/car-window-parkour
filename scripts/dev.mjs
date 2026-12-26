#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { execSync } from "node:child_process";
import { chromium } from "playwright-core";

const ROOT = path.resolve(import.meta.dirname, "..");
const CHROME_PATH = "/usr/bin/google-chrome";

function fail(msg) {
  console.error("[dev] FAIL:", msg);
  process.exit(1);
}

function validateAssetRegistry() {
  const regPath = path.join(ROOT, "docs/assets-registry.json");
  if (!fs.existsSync(regPath)) fail("Missing docs/assets-registry.json");
  const reg = JSON.parse(fs.readFileSync(regPath, "utf8"));
  if (!Array.isArray(reg.assets) || reg.assets.length === 0) {
    fail("assets-registry.json must contain a non-empty assets array");
  }
  const forbiddenLicence = /(non-commercial|no-derivatives|unlicensed)/i;
  for (const asset of reg.assets) {
    for (const k of ["id", "path", "role", "source", "author", "licence"]) {
      if (!asset[k]) fail(`Asset ${asset.id || "<unknown>"} missing required field: ${k}`);
    }
    if (forbiddenLicence.test(asset.licence)) {
      fail(`Asset ${asset.id} has disallowed licence: ${asset.licence}`);
    }
    const resolved = path.isAbsolute(asset.path) ? asset.path : path.join(ROOT, asset.path);
    if (!fs.existsSync(resolved)) {
      fail(`Registered asset path does not exist: ${asset.path}`);
    }
  }
  console.log(`[gate] asset registry OK (${reg.assets.length} entries verified)`);
}

function startStaticServer(distDir) {
  const mime = {
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".glb": "model/gltf-binary",
    ".hdr": "application/octet-stream",
    ".webp": "image/webp"
  };

  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || "/").split("?")[0];
      let filePath = path.join(distDir, urlPath === "/" ? "index.html" : urlPath);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(distDir, "index.html");
      }
      const ext = path.extname(filePath);
      res.writeHead(200, { "Content-Type": mime[ext] || "application/octet-stream" });
      fs.createReadStream(filePath).pipe(res);
    });
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function launchBrowser() {
  return chromium.launch({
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
}

async function runSmokeTest() {
  const distDir = path.join(ROOT, "dist");
  const { server, port } = await startStaticServer(distDir);
  const browser = await launchBrowser();
  const consoleErrors = [];
  const pageErrors = [];
  let backendLog = null;

  try {
    const page = await browser.newPage({ viewport: { width: 540, height: 960 } });
    page.on("console", (msg) => {
      const txt = msg.text();
      if (txt.includes("[render] backend=")) backendLog = txt;
      if (msg.type() === "error") consoleErrors.push(txt);
    });
    page.on("pageerror", (err) => pageErrors.push(String(err)));

    await page.goto(`http://127.0.0.1:${port}/?section=01-suburban-drive&autopilot=1&capture=1`, {
      waitUntil: "networkidle"
    });
    await page.waitForFunction(() => Boolean(window.__game), { timeout: 30000 });

    const s0 = await page.evaluate(() => window.__game.advanceTo(0.0));
    const s1 = await page.evaluate(() => window.__game.advanceTo(2.4));

    if (!backendLog) fail("Missing [render] backend=... startup log");
    if (consoleErrors.length > 0) fail(`Console errors: ${consoleErrors.join(" | ")}`);
    if (pageErrors.length > 0) fail(`Page errors: ${pageErrors.join(" | ")}`);
    if (Math.abs(s1.carX - 2.4 * s1.speedMps) > 0.01) {
      fail(`Deterministic advanceTo(2.4) mismatch: carX=${s1.carX}`);
    }

    console.log(`[gate] browser smoke OK (${backendLog}, t=0 -> t=2.4 carX=${s1.carX.toFixed(1)}m, 0 errors)`);
  } finally {
    await browser.close();
    server.close();
  }
}

async function runGate() {
  console.log("[gate] 1/4 TypeScript typecheck...");
  execSync("npx tsc --noEmit", { cwd: ROOT, stdio: "inherit" });

  console.log("[gate] 2/4 Vite production build...");
  execSync("npx vite build", { cwd: ROOT, stdio: "inherit" });

  console.log("[gate] 3/4 Asset provenance registry check...");
  validateAssetRegistry();

  console.log("[gate] 4/4 Headless Chrome smoke test...");
  await runSmokeTest();

  console.log("[gate] ALL CHECKS PASSED.");
}

function parseFlags(args) {
  const out = {};
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a.startsWith("--")) {
      const key = a.slice(2);
      const next = args[i + 1];
      if (!next || next.startsWith("--")) {
        out[key] = true;
      } else {
        out[key] = next;
        i++;
      }
    }
  }
  return out;
}

async function runCapture(args) {
  const flags = parseFlags(args);
  const id = flags.id || "01-suburban-drive";
  const atRaw = String(flags.at || "0.0,0.8,1.6,2.4,3.2,4.0");
  const times = atRaw.split(",").map((s) => Number(s.trim())).filter((n) => !Number.isNaN(n));
  const autopilot = flags.autopilot ? "1" : "0";
  const [wStr, hStr] = String(flags.size || "540x960").split("x");
  const width = Number(wStr) || 540;
  const height = Number(hStr) || 960;
  const outDir = path.resolve(ROOT, String(flags.out || "captures/latest"));

  if (!fs.existsSync(path.join(ROOT, "dist/index.html"))) {
    console.log("[capture] dist/ missing, building first...");
    execSync("npx vite build", { cwd: ROOT, stdio: "inherit" });
  }

  fs.mkdirSync(outDir, { recursive: true });
  const { server, port } = await startStaticServer(path.join(ROOT, "dist"));
  const browser = await launchBrowser();
  const consoleErrors = [];
  const pageErrors = [];
  let backendLog = null;

  try {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    page.on("console", (msg) => {
      const txt = msg.text();
      if (txt.includes("[render] backend=")) backendLog = txt;
      if (msg.type() === "error") consoleErrors.push(txt);
    });
    page.on("pageerror", (err) => pageErrors.push(String(err)));

    const url = `http://127.0.0.1:${port}/?section=${encodeURIComponent(id)}&autopilot=${autopilot}&capture=1`;
    await page.goto(url, { waitUntil: "networkidle" });
    await page.waitForFunction(() => Boolean(window.__game), { timeout: 30000 });

    const manifest = [];
    for (const t of times) {
      const state = await page.evaluate((time) => window.__game.advanceTo(time), t);
      await page.waitForTimeout(30);
      const filename = `t${t.toFixed(2)}.png`;
      const outPath = path.join(outDir, filename);
      await page.screenshot({ path: outPath, type: "png" });
      manifest.push({ filename, t, track: state.pose.track, action: state.pose.action, carX: state.carX });
      console.log(`[capture] saved ${path.relative(ROOT, outPath)} (track=${state.pose.track}, action=${state.pose.action})`);
    }

    if (consoleErrors.length > 0) fail(`Console errors: ${consoleErrors.join(" | ")}`);
    if (pageErrors.length > 0) fail(`Page errors: ${pageErrors.join(" | ")}`);

    console.log(`[capture] DONE (${manifest.length} frames, ${backendLog || "backend unknown"})`);
  } finally {
    await browser.close();
    server.close();
  }
}

const [, , cmd, ...rest] = process.argv;
if (cmd === "gate") {
  await runGate();
} else if (cmd === "capture") {
  await runCapture(rest);
} else {
  console.log("Usage: ./dev gate | ./dev capture --id <id> --at 0.0,0.8,... --autopilot --size 540x960 --out <dir>");
  process.exit(1);
}
