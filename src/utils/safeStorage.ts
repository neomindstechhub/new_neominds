/**
 * Safe Storage Utilities
 * 
 * Accessing localStorage or sessionStorage directly can throw exceptions 
 * in certain browser environments (e.g. private tabs, iframe previews, 
 * or when cookies/storage are blocked by user settings).
 * 
 * These wrappers catch any storage-related errors and gracefully fail or 
 * act as no-ops, preventing the application from crashing at boot time.
 */

export const safeLocalStorage = {
  getItem(key: string): string | null {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        return window.localStorage.getItem(key);
      }
    } catch (e) {
      console.warn(`[SafeStorage] Failed to get ${key} from localStorage:`, e);
    }
    return null;
  },

  setItem(key: string, value: string): void {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } catch (e) {
      console.warn(`[SafeStorage] Failed to set ${key} in localStorage:`, e);
    }
  },

  removeItem(key: string): void {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } catch (e) {
      console.warn(`[SafeStorage] Failed to remove ${key} from localStorage:`, e);
    }
  },

  clear(): void {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.clear();
      }
    } catch (e) {
      console.warn("[SafeStorage] Failed to clear localStorage:", e);
    }
  }
};

export const safeSessionStorage = {
  getItem(key: string): string | null {
    try {
      if (typeof window !== "undefined" && window.sessionStorage) {
        return window.sessionStorage.getItem(key);
      }
    } catch (e) {
      console.warn(`[SafeStorage] Failed to get ${key} from sessionStorage:`, e);
    }
    return null;
  },

  setItem(key: string, value: string): void {
    try {
      if (typeof window !== "undefined" && window.sessionStorage) {
        window.sessionStorage.setItem(key, value);
      }
    } catch (e) {
      console.warn(`[SafeStorage] Failed to set ${key} in sessionStorage:`, e);
    }
  },

  removeItem(key: string): void {
    try {
      if (typeof window !== "undefined" && window.sessionStorage) {
        window.sessionStorage.removeItem(key);
      }
    } catch (e) {
      console.warn(`[SafeStorage] Failed to remove ${key} from sessionStorage:`, e);
    }
  },

  clear(): void {
    try {
      if (typeof window !== "undefined" && window.sessionStorage) {
        window.sessionStorage.clear();
      }
    } catch (e) {
      console.warn("[SafeStorage] Failed to clear sessionStorage:", e);
    }
  }
};

/**
 * Checks if browser storage is fully functional.
 * Returns false if blocked, private browsing restrictions apply, etc.
 */
export function isStorageAvailable(): boolean {
  try {
    const testKey = "__storage_test_key__";
    if (typeof window === "undefined" || !window.localStorage) return false;
    window.localStorage.setItem(testKey, "test");
    window.localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
}
