import type { ActionButton, ComboEngine, ComboHudSnapshot, InputDir } from "../game/comboEngine";

export interface ControlDeckHandle {
  updateHud(hud: ComboHudSnapshot, autopilot: boolean): void;
  destroy(): void;
}

export interface ControlDeckCallbacks {
  engine: ComboEngine;
  isAutopilot: () => boolean;
  setAutopilot: (enabled: boolean) => void;
}

/**
 * Tactile THPS-style 4-way Depth/Direction D-Pad + 4-Button Diamond (JUMP / GRIND / FLIP / STYLE)
 * with full Multi-Touch, Mouse, and Keyboard support, plus live Arcade Combo Ticker & Special Meter.
 */
export function mountControlDeck(callbacks: ControlDeckCallbacks): ControlDeckHandle {
  const { engine, isAutopilot, setAutopilot } = callbacks;

  const modeBtn = document.getElementById("mode-toggle") as HTMLButtonElement | null;
  const scoreValEl = document.getElementById("hud-score-val");
  const bestValEl = document.getElementById("hud-best-val");
  const comboTickerEl = document.getElementById("combo-ticker");
  const comboChainEl = document.getElementById("combo-chain");
  const comboMathEl = document.getElementById("combo-math");
  const comboGraceFillEl = document.getElementById("combo-grace-fill");
  const bankedEl = document.getElementById("banked-banner");
  const vehicleCueEl = document.getElementById("vehicle-cue");
  const specialFillEl = document.getElementById("special-fill");
  const specialLabelEl = document.getElementById("special-label");
  const styleBtnEl = document.querySelector<HTMLButtonElement>('[data-action="style"]');

  const activeDirs = new Set<Exclude<InputDir, "neutral">>();
  const ensurePlayMode = () => {
    if (isAutopilot()) setAutopilot(false);
  };

  const syncDirection = () => {
    const order: Exclude<InputDir, "neutral">[] = ["up", "down", "left", "right"];
    let picked: InputDir = "neutral";
    for (const d of order) {
      if (activeDirs.has(d)) {
        picked = d;
        break;
      }
    }
    engine.setDirection(picked);
  };

  const setBtnPressedVisual = (el: HTMLElement | null, pressed: boolean) => {
    if (!el) return;
    el.classList.toggle("is-pressed", pressed);
  };

  // Mode toggle button
  const onModeClick = () => {
    setAutopilot(!isAutopilot());
  };
  modeBtn?.addEventListener("click", onModeClick);

  // Bind D-Pad buttons with multi-touch pointer events
  const dirButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-dir]"));
  const cleanups: (() => void)[] = [];

  for (const btn of dirButtons) {
    const dir = btn.dataset.dir as Exclude<InputDir, "neutral">;
    const onDown = (e: PointerEvent) => {
      e.preventDefault();
      ensurePlayMode();
      activeDirs.add(dir);
      engine.tapDirection(dir);
      syncDirection();
      setBtnPressedVisual(btn, true);
    };
    const onUp = (e: PointerEvent) => {
      e.preventDefault();
      activeDirs.delete(dir);
      syncDirection();
      setBtnPressedVisual(btn, false);
    };
    btn.addEventListener("pointerdown", onDown);
    btn.addEventListener("pointerup", onUp);
    btn.addEventListener("pointercancel", onUp);
    btn.addEventListener("pointerleave", onUp);
    cleanups.push(() => {
      btn.removeEventListener("pointerdown", onDown);
      btn.removeEventListener("pointerup", onUp);
      btn.removeEventListener("pointercancel", onUp);
      btn.removeEventListener("pointerleave", onUp);
    });
  }

  // Bind THPS 4 Action Buttons with multi-touch pointer events
  const actionButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-action]"));
  for (const btn of actionButtons) {
    const action = btn.dataset.action as ActionButton;
    const onDown = (e: PointerEvent) => {
      e.preventDefault();
      ensurePlayMode();
      engine.pressButton(action);
      setBtnPressedVisual(btn, true);
    };
    const onUp = (e: PointerEvent) => {
      e.preventDefault();
      engine.releaseButton(action);
      setBtnPressedVisual(btn, false);
    };
    btn.addEventListener("pointerdown", onDown);
    btn.addEventListener("pointerup", onUp);
    btn.addEventListener("pointercancel", onUp);
    btn.addEventListener("pointerleave", onUp);
    cleanups.push(() => {
      btn.removeEventListener("pointerdown", onDown);
      btn.removeEventListener("pointerup", onUp);
      btn.removeEventListener("pointercancel", onUp);
      btn.removeEventListener("pointerleave", onUp);
    });
  }

  // Keyboard bindings (WASD / Arrows + Space, J, K, L)
  const keyToDir: Record<string, Exclude<InputDir, "neutral">> = {
    ArrowUp: "up",
    KeyW: "up",
    ArrowDown: "down",
    KeyS: "down",
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right"
  };

  const keyToAction: Record<string, ActionButton> = {
    Space: "jump",
    KeyJ: "grind",
    KeyK: "flip",
    KeyL: "style"
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.repeat) return;
    const dir = keyToDir[e.code];
    if (dir) {
      e.preventDefault();
      ensurePlayMode();
      activeDirs.add(dir);
      engine.tapDirection(dir);
      syncDirection();
      setBtnPressedVisual(document.querySelector(`[data-dir="${dir}"]`), true);
      return;
    }
    const act = keyToAction[e.code];
    if (act) {
      e.preventDefault();
      ensurePlayMode();
      engine.pressButton(act);
      setBtnPressedVisual(document.querySelector(`[data-action="${act}"]`), true);
    }
  };

  const onKeyUp = (e: KeyboardEvent) => {
    const dir = keyToDir[e.code];
    if (dir) {
      activeDirs.delete(dir);
      syncDirection();
      setBtnPressedVisual(document.querySelector(`[data-dir="${dir}"]`), false);
      return;
    }
    const act = keyToAction[e.code];
    if (act) {
      engine.releaseButton(act);
      setBtnPressedVisual(document.querySelector(`[data-action="${act}"]`), false);
    }
  };

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);

  const updateHud = (hud: ComboHudSnapshot, autopilot: boolean) => {
    if (modeBtn) {
      modeBtn.textContent = autopilot ? "AUTO" : "PLAY";
      modeBtn.classList.toggle("is-auto", autopilot);
    }
    if (scoreValEl) scoreValEl.textContent = hud.score.toLocaleString();
    if (bestValEl) bestValEl.textContent = hud.bestCombo.toLocaleString();

    // Live THPS Combo Ticker
    const hasCombo = hud.multiplier > 0 && hud.basePoints > 0;
    if (comboTickerEl) {
      comboTickerEl.classList.toggle("is-active", hasCombo);
      comboTickerEl.classList.toggle("is-special", hud.specialActive);
    }
    if (comboChainEl && hasCombo) {
      comboChainEl.textContent = hud.activeTricks.join("  +  ");
    }
    if (comboMathEl && hasCombo) {
      comboMathEl.textContent = `${hud.basePoints.toLocaleString()} × ${hud.multiplier}`;
    }
    if (comboGraceFillEl) {
      const ratio = hud.manualActive ? hud.manualRatio : hud.graceRatio;
      comboGraceFillEl.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio))})`;
      comboGraceFillEl.classList.toggle("is-manual", hud.manualActive);
    }

    // Banked combo flash banner
    if (bankedEl) {
      if (hud.bankedBanner) {
        bankedEl.textContent = `+${hud.bankedBanner.points.toLocaleString()} BANKED!`;
        bankedEl.style.opacity = String(hud.bankedBanner.alpha);
        bankedEl.classList.add("is-visible");
      } else {
        bankedEl.classList.remove("is-visible");
        bankedEl.style.opacity = "0";
      }
    }

    // Interactive tall-vehicle proximity cue
    if (vehicleCueEl) {
      if (hud.nearbyVehicleLabel && !autopilot) {
        vehicleCueEl.textContent = hud.nearbyVehicleLabel;
        vehicleCueEl.classList.add("is-visible");
      } else {
        vehicleCueEl.classList.remove("is-visible");
      }
    }

    // Special Meter bar in console header
    if (specialFillEl) {
      specialFillEl.style.width = `${Math.round(hud.specialMeter)}%`;
      specialFillEl.classList.toggle("is-ready", hud.specialReady);
    }
    if (specialLabelEl) {
      specialLabelEl.textContent = hud.specialReady
        ? "⚡ SPECIAL READY! [L]"
        : `SPECIAL ${Math.round(hud.specialMeter)}%`;
      specialLabelEl.classList.toggle("is-ready", hud.specialReady);
    }
    if (styleBtnEl) {
      styleBtnEl.classList.toggle("is-special-ready", hud.specialReady);
    }
  };

  const destroy = () => {
    modeBtn?.removeEventListener("click", onModeClick);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
    for (const fn of cleanups) fn();
  };

  return { updateHud, destroy };
}
