/**
 * Cache Manager
 *
 * Detects when a new build has been deployed and automatically clears
 * stale browser caches + service worker caches so users always get
 * fresh content without manual hard-reloads.
 *
 * On the same build version, caches are left intact for fast repeat visits.
 */

import { safeLocalStorage, safeSessionStorage, isStorageAvailable } from "./safeStorage";

declare const __APP_BUILD_TS__: string;

const VERSION_KEY = "nm_build_ts";
// Generic "already reloaded this tab session" flag — NOT version-specific.
// A version-specific flag causes an infinite reload loop when builds deploy
// faster than the page loads (e.g. Lovable live-edit / CI auto-deploy),
// because each load sees a brand-new __APP_BUILD_TS__ that never matches
// the stored flag.
const RELOAD_FLAG = "nm_cache_cleared";

async function clearAllCaches(): Promise<void> {
  try {
    // 1. Clear Cache Storage (service worker caches)
    if (typeof window !== "undefined" && "caches" in window) {
      const cacheNames = await caches.keys();
      await Promise.all(cacheNames.map((name) => caches.delete(name)));
    }
  } catch (e) {
    console.warn("[CacheManager] Failed to clear cache storage:", e);
  }

  try {
    // 2. Unregister all service workers so the new one installs cleanly
    if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((sw) => sw.unregister()));
    }
  } catch (e) {
    console.warn("[CacheManager] Failed to unregister service workers:", e);
  }
}

export async function initCacheManager(): Promise<void> {
  try {
    // 1. Check storage availability.
    // If browser blocks storage (e.g. Safari private tab, restricted settings), 
    // we cannot store the reload flag, so doing a reload would result in an infinite reload loop.
    // Hence, skip cache manager logic if storage is unavailable.
    if (!isStorageAvailable()) {
      console.warn("[CacheManager] Storage not functional. Skipping reload logic.");
      return;
    }

    // In dev mode, aggressively unregister service workers & clear caches to prevent serving stale app state on localhost
    if (typeof __APP_BUILD_TS__ === "undefined" || __APP_BUILD_TS__ === "dev") {
      await clearAllCaches();
      return;
    }

    const storedVersion = safeLocalStorage.getItem(VERSION_KEY);
    const currentVersion = __APP_BUILD_TS__;

    // Same version — nothing to do, caches are valid
    if (storedVersion === currentVersion) return;

    // New version detected.
    // Guard: only reload ONCE per tab session, regardless of which version we
    // land on. This prevents an infinite reload loop when multiple builds
    // deploy in rapid succession and each page load sees a different timestamp.
    const alreadyReloaded = safeSessionStorage.getItem(RELOAD_FLAG) === "1";
    if (alreadyReloaded) {
      // Accept whatever version was served; update localStorage and move on.
      safeLocalStorage.setItem(VERSION_KEY, currentVersion);
      return;
    }

    // Clear all caches, mark session as reloaded, then hard-reload once.
    await clearAllCaches();
    safeLocalStorage.setItem(VERSION_KEY, currentVersion);
    safeSessionStorage.setItem(RELOAD_FLAG, "1");

    // Hard reload — bypass any remaining HTTP cache
    if (typeof window !== "undefined" && window.location) {
      console.log("[CacheManager] New deployment version detected. Hard reloading once to clear stale cache.");
      window.location.reload();
    }
  } catch (error) {
    console.error("[CacheManager] Cache manager initialization error:", error);
  }
}

