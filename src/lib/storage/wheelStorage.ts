import { STORAGE_KEYS } from "../../config/storageKeys";
import { WHEEL_MAX_STREAK } from "../../config/wheel";

function safeGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /*игнор*/
  }
}

function safeRemove(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    /* игнор */
  }
}

export function readWheelNextSpin(): number | null {
  const raw = safeGet(STORAGE_KEYS.wheelNextSpin);
  if (!raw) return null;
  const t = Number.parseInt(raw, 10);
  if (!Number.isFinite(t) || t <= Date.now()) {
    safeRemove(STORAGE_KEYS.wheelNextSpin);
    return null;
  }
  return t;
}

export function writeWheelNextSpin(timestamp: number) {
  safeSet(STORAGE_KEYS.wheelNextSpin, String(timestamp));
}

export function removeWheelNextSpin() {
  safeRemove(STORAGE_KEYS.wheelNextSpin);
}

export function readWheelStreak(): number {
  const raw = safeGet(STORAGE_KEYS.wheelStreak);
  if (raw == null) return 0;
  const n = Number.parseInt(raw, 10);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(WHEEL_MAX_STREAK, n));
}

export function writeWheelStreak(value: number) {
  const clamped = Math.max(
    0,
    Math.min(WHEEL_MAX_STREAK, Math.floor(value))
  );
  safeSet(STORAGE_KEYS.wheelStreak, String(clamped));
}
