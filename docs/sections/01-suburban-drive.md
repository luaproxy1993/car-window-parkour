# Section 01: Suburban Drive (`01-suburban-drive`)

> Stage: **Stage 0 (Section Contract) + Stage 1 (3D Render Base & Graybox Speed-Feel Verification)**
> Visual Reference Anchor: `/workspace/car-window-refs/02_powerlines_rooftops_foreground_blur.jpg` (Photo 3 — excluded from player build)

---

## 1. Essence

Sitting in the rear seat of a family car cruising at **100 km/h (28 m/s)** along a sunlit suburban expressway, looking out the side window in **9:16 portrait**. An imagined 1.75m dark-silhouette stickman with a bright vermilion scarf sprints, vaults, dives, and skims across three real 3D depth planes—near concrete highway barrier, mid-air sagging power lines, and sunlit suburban rooftops—while distant blue-hazed mountains glide slowly along the horizon.

**Core feeling to prove in Stage 1:** Unmistakable real-world 3D parallax speed-feel—the concrete barrier 3.8m outside the glass streaks violently with photographic horizontal shutter blur, power lines and steel lattice towers sweep across a crisp sunlit cerulean sky, and suburban rooftops scroll steadily in the mid-distance, all framed by a dark matte car window above a 34% portrait thumb-control deck.

**Joins:** Opens the homebound drive; leads into Stage 2 biome transitions (Suburban -> Elevated Viaduct -> Twilight Expressway).

---

## 2. Layout (Single Source of Truth)

All physical coordinates, depths, heights, speeds, and beat timings live exclusively in `src/layout/suburbanLayout.ts`. No magic numbers may be duplicated in builders, camera code, or scripts.

| Element | Source Constant | Value / Depth | Notes |
| --- | --- | --- | --- |
| Car cruise speed | `CAR_SPEED_MPS` | `28.0 m/s` (~101 km/h) | World scrolls along `-X` relative to car |
| Stickman scale | `STICKMAN_HEIGHT_M` | `1.75 m` | Reference human proportion |
| Portrait viewport split | `VIEWPORT` | `540×960` (66% window / 34% console) | Locked to mobile play framing from day one |
| Camera | `CAMERA` | `pos [0, 1.58, 0]`, `lookAt [0, 3.65, -24]`, `fov 64°` | Rear-seat side-window perspective + micro-bob |
| Track 1 (Near) | `TRACKS.guardrail` | `z = -4.2 m`, `y = 1.05 m` | Concrete Jersey barrier, asphalt shoulder, delineator posts |
| Track 2 (Mid-Near) | `TRACKS.powerline` | `z = -12.0 m`, `y = 5.20 m` (sag `0.58 m`) | Utility poles every `32 m`, catenary cables; lattice towers at `z = -18.5 m` |
| Track 3 (Mid-Far) | `TRACKS.rooftop` | `z = -28.0 m`, `y = 4.90 m` | Modular sunlit suburban pitched roofs, eaves, trees |
| Horizon | `WORLD_RHYTHM.mountainZ` | `z = -255.0 m` | Sculpted 3D mountain ridge in aerial blue haze |

---

## 3. Autopilot Showcase Beats

Defined in `AUTOPILOT_BEATS` inside `src/layout/suburbanLayout.ts` (deterministic loop `0.0s .. 4.5s`):

| Window (s) | Action | From -> To Track | World Event & Player Read |
| --- | --- | --- | --- |
| `0.00 – 0.55` | `run` | `powerline -> powerline` | Stickman sprints along sagging black catenary wire silhouetted against bright cerulean sky |
| `0.55 – 1.15` | `vault` | `powerline -> rooftop` | High parabolic vault off the wire toward sunlit suburban pitched rooftops |
| `1.15 – 2.05` | `run` | `rooftop -> rooftop` | Bounding across pitched slate/terracotta roofs behind the lattice tower plane |
| `2.05 – 2.65` | `dive` | `rooftop -> guardrail` | Forward dive across depth planes toward the streaking near concrete barrier |
| `2.65 – 3.55` | `skim` | `guardrail -> guardrail` | Low crouch slide/skim along the sunlit concrete Jersey barrier top with sparks |
| `3.55 – 4.50` | `launch` | `guardrail -> powerline` | Spring launch back up into the sky toward the overhead power lines |

---

## 4. Shots & Deterministic Capture Command

- **Reference:** `/workspace/car-window-refs/02_powerlines_rooftops_foreground_blur.jpg` (Photo 3).
  - **Keep:** Crisp bright cerulean-to-pale-cream sunlit sky with wispy clouds; strong horizontal shutter motion blur on the near white/grey concrete barrier, asphalt shoulder, and grassy embankment; crisp dark multi-tier power lines and tall steel lattice transmission towers against the sky; sunlit warm-wall / pitched-roof suburban houses; blue-hazed distant mountain ridge.
  - **Exclude:** Never project Photo 3 or any 2D background image onto the scene; all scenery is traversable 3D geometry. No cluttered Stage 3 HUD widgets yet—keep the bottom 34% console clean and matte dark.
- **Resolution:** `540x960` (9:16 portrait).
- **Seed:** `SECTION_SEED = 19930407`.
- **Lighting:** ACES Filmic tone mapping, warm sunlit directional key + soft shadows + cool-sky/warm-ground hemisphere bounce + exponential aerial fog.
- **Exact Capture Command:**

```sh
./dev capture --id 01-suburban-drive --at 0.0,0.8,1.6,2.4,3.2,4.0 --autopilot --size 540x960 --out captures/after
```

| Shot | Time | Expected Moment |
| --- | --- | --- |
| `t0.00.png` | `0.0s` | Establishing frame: stickman sprinting on powerline, concrete barrier heavily blurred, lattice tower & rooftops visible |
| `t0.80.png` | `0.8s` | Mid-vault transition from powerline toward suburban rooftop |
| `t1.60.png` | `1.6s` | Running across sunlit pitched rooftops in mid-distance |
| `t2.40.png` | `2.4s` | Mid-dive descending from rooftops toward near concrete barrier |
| `t3.20.png` | `3.2s` | High-speed low-crouch skim on the streaking near concrete barrier |
| `t4.00.png` | `4.0s` | Upward launch from guardrail back toward overhead powerlines |

---

## 5. Assets

All assets are registered in `docs/assets-registry.json`. Stage 1 uses 100% procedural CC0 Three.js geometry and shaders authored in-repo; Photo 3 is registered as `visual-reference-only` and `shippedInBuild: false`.

---

## 6. Territory

Files owned by `01-suburban-drive`:
- `docs/sections/01-suburban-drive.md`
- `docs/assets-registry.json`
- `src/layout/suburbanLayout.ts`
- `src/world/buildSky.ts`
- `src/world/buildHighway.ts`
- `src/world/buildPowerlines.ts`
- `src/world/buildSuburbs.ts`
- `src/world/buildCarInterior.ts`
- `src/world/buildStickman.ts`
- `src/render/motionBlurPass.ts`
- `src/game/SuburbanDriveApp.ts`
- `src/main.ts`, `src/style.css`
- `scripts/dev.mjs`, `dev`

---

## 7. Observable Acceptance Criteria

### Artifacts (A)
- **A1:** Zero console errors, zero uncaught page errors, zero WebGL shader compilation warnings during `./dev gate` and `./dev capture`.
- **A2:** No Z-fighting, floating barrier segments, detached powerline ends, or broken depth-blur halos clipping through the car window frame.
- **A3:** Deterministic `window.__game.advanceTo(t)` reproduces identical poses and world offsets across runs.

### Readability (R)
- **R1:** All three traversable tracks (near barrier, mid powerlines, mid-far rooftops) plus distant mountains are immediately distinguishable in `t0.00.png` – `t4.00.png`.
- **R2:** The 1.75m stickman proxy and vermilion scarf read clearly against both sky and suburban rooftops across all 6 frames.
- **R3:** Bottom 34% dark car-interior console deck cleanly frames the 9:16 portrait layout without occluding the runnable tracks.
- **R4:** Car window interior framing (door sill + subtle pillar edges) grounds the camera inside the rear seat without blocking sightlines.

### Craft (C)
- **C1:** Lighting and sky atmosphere match Photo 3's bright, clear sunlit air (cerulean zenith -> pale warm horizon haze, blue-hazed distant mountains, warm sunlit / cool shadow house contrast).
- **C2:** Real depth-aware horizontal shutter motion blur strongly streaks the near concrete barrier & road (`z ≈ -3.8m`) while keeping mid-far rooftops, lattice towers, mountains, stickman, and car interior crisp.
- **C3:** Power lines show genuine 3D catenary sag spanning between utility poles and steel lattice towers; suburban houses have pitched roofs, eaves, and architectural silhouettes (no flat neon boxes).
- **C4:** `[render] backend=...` is logged on startup and verified in headless Chrome via `./dev gate`.

### Showcase (S)
- **S1:** Subtle car suspension micro-bob and faint tinted glass reflection add physical presence without distracting from gameplay readability.
- **S2:** Guardrail skim at `t3.20.png` displays kinetic sparks/motion accent confirming contact with the near barrier.

---

## 8. Exit & Stop Conditions

- **Exit (Stage 0 + Stage 1):** `./dev gate` passes; all 6 `captures/before/` frames inspected, top visual weaknesses fixed, all 6 `captures/after/` frames inspected at play size, all A/R/C criteria pass, and review log updated.
- **Stop:** If two consecutive revision passes yield no visual improvement or a driver/headless blocker prevents rendering, stop and report exact logs and frames.

---

## 9. Review Log

- **Pass 0 (Setup):** Contract, single-source layout (`src/layout/suburbanLayout.ts`), and asset registry (`docs/assets-registry.json`) created.
- **Pass 1 (`captures/before/`, self-review, `[render] backend=webgl2`):** Inspected all 6 frames (`t0.00.png` – `t4.00.png`). Identified 6 concrete visual weaknesses: (1) narrow `46°` FOV cropped the stickman on powerlines (`t0.00`, `t0.80`, `t4.00`) and hid the cerulean upper sky and distant mountains; (2) uniform grey concrete barrier lacked texture detail to show shutter streaking, and bilateral blur rejected thin foreground delineator posts; (3) trees read as oversized single-sphere lollipops; (4) car window pillars were overly thick (~18% crop); (5) stickman scarf parented to torso rotated vertically upward during dive (`t2.40`); (6) hero steel lattice tower sat off-frame in `t0.00`.
- **Pass 2 (`captures/after/`, self-review, `[render] backend=webgl2`):** Widened camera FOV to `64°` (`lookAt.y = 3.65`) and pushed Track 3 rooftops to `z = -28m`; added procedural concrete/asphalt/embankment CanvasTextures and upgraded motion blur to a 41-tap foreground-aware horizontal shutter kernel; replaced lollipop trees with multi-cluster organic trees and added fascia/wings/framed windows to houses; slimmed car interior pillars; re-parented scarf to `root` neck world position so it trails horizontally in `-X` slipstream in every pose; shifted lattice tower phase so hero pylon frames `t0.00` & `t2.40`. Re-ran `./dev gate` (PASS, 0 errors) and inspected all 6 `captures/after/*.png` frames: all A1–A3, R1–R4, C1–C4, S1–S2 criteria pass for Stage 1 blockout/render-base. Independent sign-off remains open.


### Stage 2A — PBR Textures, Daytime Sky HDRI & 3D Asset Pass (2026-12-27)
- **Downloaded & registered Poly Haven CC0 1K PBR sets** (`asphalt_01`, `concrete_floor_worn_001`, `sparse_grass`, `roof_09`, `roof_slates_03`, `beige_wall_001`) plus clear sunlit sky HDRI (`autumn_field_puresky_1k.hdr`) wired via `RGBELoader` + `PMREMGenerator`.
- **Downloaded, simplified & integrated Poly Haven CC0 3D GLB trees** (`tree_small_02.glb`, `jacaranda_tree.glb`) via `GLTFLoader` with Box3 auto-normalization (`y = 0` grounding, real-world metre scaling).
- **Fal Image-to-3D status**: Generated & visually verified all 5 isolated studio reference stills (`assets/stills/*.jpg`) and selected `bytedance/seed3d/v3` ($0.012 / 1K tokens). Upload/generation hit a hard Fal `billing_block` (403 `balance_exhausted`, $0 spent); stills and job manifest saved in `assets-manifest.json` for immediate 1-step submission once credits are topped up.
- **Polish pass after visual inspection**: Re-exported GLB trees with `--simplify-lock-border true` and higher ratio to restore lush leafy canopies; brightened sunlit concrete Jersey barrier and grass embankment while deepening asphalt to match Photo 3 contrast; updated console badge to Stage 2A.

## 6. Stage 2A — Pure-Code High-Density Micro-Voxel Asset Pass

- **Architecture:** 100% pure-code high-density micro-voxel engine (`src/voxels/VoxelGrid.ts`, `src/voxels/greedyMesher.ts`) with zero external GLB/texture downloads (~141.7 kB gzipped production bundle).
- **Meshing & Shading:** Face culling + Greedy Meshing merging coplanar faces on `(colorHex, ao0, ao1, ao2, ao3)`, exact 4-corner per-vertex Voxel Ambient Occlusion, anisotropy-free quad diagonal flipping, and `THREE.Color().setHex(hex).convertSRGBToLinear()` vertex colors under `SRGBColorSpace` + `ACESFilmicToneMapping`.
- **Teardown-Style Sunlight:** Warm afternoon `DirectionalLight` (`#fff3da`, intensity `3.15`, `2048x2048` `PCFSoftShadowMap`), cool-sky / warm-earth `HemisphereLight` (`#9ad0ff` / `#8f8878`, intensity `1.24`), cool sky bounce fill (`#b5dcff`, `0.52`), and pale sunlit horizon `FogExp2` (`0xc9ddef`, `0.0022`).
- **Capture Directory:** `captures/stage2a-voxel/` (`t0.00.png`, `t0.80.png`, `t1.60.png`, `t2.40.png`, `t3.20.png`, `t4.00.png`).

### Micro-Voxel Asset Library Summary (Seed `19930407`)

| Module | Archetype | Voxel Size | Triangles / Mesh | Vertices / Mesh | Instances |
| --- | --- | --- | --- | --- | --- |
| `buildSuburbs.ts` | Gabled Ceramic-Tile House (Terracotta) | 0.16 m | 51,634 | 103,268 | 34 |
| `buildSuburbs.ts` | Gabled Ceramic-Tile House (Slate-Blue) | 0.16 m | 51,456 | 102,912 | 26 |
| `buildSuburbs.ts` | Modern Two-Story Home (Solar Panels + Balcony) | 0.16 m | 38,028 | 76,056 | 26 |
| `buildSuburbs.ts` | Mid-Rise Suburban Apartment (3–4F + Water Tank) | 0.18 m | 53,826 | 107,652 | 28 |
| `buildSuburbs.ts` | Roadside Corner Shop (Striped Awning + Vending) | 0.16 m | 33,180 | 66,360 | 14 |
| `buildSuburbs.ts` | Light Industrial / Suburban Shed (Clerestory) | 0.16 m | 39,228 | 78,456 | 18 |
| `buildPowerlines.ts` | Steel Lattice Transmission Tower (Red/White Top) | 0.16 m | 13,798 | 27,596 | 10 |
| `buildPowerlines.ts` | Concrete Utility Pole (Transformer + Streetlamp) | 0.12 m | 2,528 | 5,056 | 16 |
| `buildHighway.ts` | Weathered Concrete Jersey Barrier | 0.10 m | 6,360 | 12,720 | 54 |
| `buildHighway.ts` | W-Beam Steel Guardrail | 0.10 m | 2,178 | 4,356 | 54 |
| `buildHighway.ts` | Kilometer Marker / Delineator Post | 0.08 m | 188 | 376 | 38 |
| `buildHighway.ts` | Overhead Green Highway Gantry Sign | 0.16 m | 3,232 | 6,464 | 7 |
| `buildFoliage.ts` | Tall Cedar / Cypress | 0.15 m | 4,204 | 8,408 | 50 |
| `buildFoliage.ts` | Lush Broad-Leaf Roadside Tree | 0.16 m | 6,610 | 13,220 | 60 |
| `buildFoliage.ts` | Trimmed Roadside Hedgerow | 0.14 m | 2,814 | 5,628 | 100 |

### Visual QA & Polish Log (2026-12-27)
- **Pass 1 Inspection:** Dense micro-voxel suburban silhouette, corner shop awning, water-tank apartments, utility poles, and motion-blurred concrete Jersey barriers read strongly, but (1) steel lattice towers rendered too dark due to high PBR metalness without an envMap and clipped slightly above the upper window edge, (2) shaded tree undersides crushed toward near-black under default AO, (3) slate roofs read dark charcoal, and (4) distant mountain ridges sat hidden behind the 3-row suburban skyline.
- **Pass 2 Polish:** Refined lattice tower to `0.16m` galvanized steel (`metalness: 0.10`, bright `#9ca8b4` steel + crisp red/white aviation bands framed cleanly inside the portrait window), lifted foliage palette & AO curve (`[1.0, 0.86, 0.73, 0.60]`), brightened terracotta/slate roof tiles and sunlit concrete barrier against darker asphalt, raised `HemisphereLight` / `DirectionalLight` / exposure (`1.12`), and elevated the distant blue-hazed mountain ridges. Re-verified with `./dev gate` (0 errors).

## 7. Stage 2A — Passing Highway Traffic

- **Module:** `src/world/buildTraffic.ts` (pure-code `VoxelGrid` + greedy mesher, 0.10 m voxels, baked 4-corner AO, linear sRGB vertex colors).
- **Archetypes:** box delivery truck (corrugated cargo box, blue/orange logistics stripe, mudflaps, marker lights); compact sedan in metallic silver, deep navy and warm red; family SUV (silver-grey, roof rails, tinted rear glass); commuter van (cream, sliding-door seam, roof rack); highway coach (panoramic tinted windows, rooftop AC pods, blue/amber stripe). All have tinted glass with sky-blue top sheen, rubber tyres with alloy rims, mirrors, bumpers, warm headlights and red taillights.
- **Lane placement:** The asphalt between the camera and the Jersey barrier lies below the window sill, and a vehicle there is ~3 m from the lens, so it fills the window and its wheels are cropped. Traffic therefore runs on two frontage lanes beyond the barrier, W-beam and delineators: overtaking lane `z = -9.4` (33.2 m/s, sedans) and cruising lane `z = -11.1` (23.0 m/s, truck / SUV / van / coach). A paved frontage strip was added in `buildHighway.ts`, and the embankment hedgerows were moved back to `z ≈ -13.4`.
- **Motion & blur:** Positions are pure functions of `t` (`rel = relAtZero + speed·t − carX`, wrapped at 240 m far off-screen), so `advanceTo(t)` stays deterministic. Traffic renders in its own lit scene composited after the depth-aware shutter blur, so vehicles stay crisp while the stationary barrier and road keep the strong 28 m/s streak. The stickman overlay is drawn last and stays readable.
- **Captures:** `captures/stage2a-traffic/` — t0.00 silver sedan + truck; t0.80 box truck + navy sedan; t1.60 navy sedan + truck; t2.40 silver SUV + van; t3.20 cream van; t4.00 red sedan + coach.
- **Polish:** First attempt put vehicles in the near lane (z ≈ -2.7): they filled the frame and blocked the view. Moved to the far-side lanes, split into two lanes with fixed spacing so vehicles no longer overlap, and recolored the SUV from dark green (blended into hedges) to silver-grey.

## 8. Stage 3 — THPS Combo System, Dense Depth-Occluded Traffic & Landmark Expansion (2026-12-27)

- **THPS Combo Engine (`src/game/comboEngine.ts`, `src/ui/ControlDeck.ts`, `src/world/buildTrickVfx.ts`, `src/world/buildStickman.ts`):** Playable by default (`PLAY` mode) with `PLAY / AUTO` toggle and `?autopilot=1` deterministic support. Includes 4-way depth/modifier D-Pad + 4-button diamond (`JUMP / GRIND / FLIP / STYLE`), 250ms input buffering, 1.4s landing grace, 1.8s Manual Slide bridge, 250ms Revert Hop, magnetic wire/rail/rooftop/truck-bus-roof grind snapping, Special Meter (0–100%) with golden burst VFX + 45ms hit-stop + +3° FOV kick, live Combo Ticker, and zero harsh game-over (auto tuck-roll recovery).
- **Dense Depth-Occluded Traffic (`src/world/buildTraffic.ts`, `src/render/motionBlurPass.ts`):** Upgraded to 22 active micro-voxel vehicles (8 archetypes incl. teal sedan) on a tighter 132m cycle so 1–2 vehicles pass every 1–2 seconds. Added dual-depth target compositing in `motionBlurPass.ts` so the near Jersey barrier, W-beam, and delineators cleanly occlude lower vehicle tires. Exposed `getNearbyTallVehicle(worldX)` for interactive Box Truck & Coach Bus roof grinds/vaults.
- **Expanded Micro-Voxel Landmarks & Buildings (`src/world/buildLandmarks.ts`, `src/world/buildSuburbs.ts`):** Added Pedestrian Overpass Footbridge, Roadside Gas Station, Tall Roadside Billboards (2 variants), Hillside Water Tower, Red-White Radio Mast, Distant Yellow Construction Crane, plus Mint-Roof Villa and Warm Brick Townhouse suburban building archetypes.
- **Captures:** `captures/stage3-combo/`.


## Stage 4: 1280m Multi-Zone Route, Track Gaps & Wipeout Stakes
- **Macro-Route (`src/layout/routeZones.ts`)**: Deterministic `1280m` repeating loop (~45.7s at 28 m/s) across 4 visually distinct biomes:
  1. `0–360m` **SUBURBS** (wire gap #1 at `210–295m`, 1 distant water tower, 1 radio mast).
  2. `360–660m` **COMMERCIAL** (wire gap #2 at `450–560m`, 1 gas station, 1 pedestrian overpass, 2 billboards).
  3. `660–960m` **COUNTRYSIDE** (rooftop gap begins at `665m`, sunlit terraced farm fields, greenhouses, farm silos, 4 spinning wind turbines, only 1 yellow crane at `925m`, wire cuts out at `900m`).
  4. `960–1280m` **RIVER BRIDGE** (Steel Warren Truss bridge + concrete piers + shimmering blue river at `960–1220m`; NO wires `900–1210m` and NO rooftops `960–1220m` — ride Guardrail or passing truck/bus roofs!).
- **Real Track-Gap Wipeout & Instant Retry**: 280ms coyote window off ended wires/rooftops, top Zone/Track-Status strip + `⚠ WIRE/ROOF ENDS` lookahead banner, dramatic tumbling Wipeout fall + Combo Lost + instant `RETRY [SPACE]`.
