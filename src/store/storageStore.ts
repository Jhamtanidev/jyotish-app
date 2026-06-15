/**
 * Unified storage adapter.
 *
 *   • Production / EAS dev-client build → react-native-mmkv (native, fast)
 *   • Expo Go (no native modules)        → AsyncStorage fallback
 *
 * The async interface stays identical either way so the rest of the app
 * doesn't need to know which backend is in use.
 */

import AsyncStorage from "@react-native-async-storage/async-storage";

interface StorageBackend {
  set(key: string, value: string): void;
  getStringAsync(key: string): Promise<string | undefined>;
  /** Synchronous read — works only on MMKV; AsyncStorage backend always returns undefined. */
  getString(key: string): string | undefined;
  remove(key: string): void;
}

function buildMmkvBackend(): StorageBackend | null {
  // require() inside try/catch — if the native module isn't installed
  // (Expo Go), this throws synchronously and we fall through to AsyncStorage.
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mmkv = require("react-native-mmkv") as {
      MMKV: new (config?: { id?: string }) => {
        set: (k: string, v: string) => void;
        getString: (k: string) => string | undefined;
        delete: (k: string) => void;
      };
    };
    const instance = new mmkv.MMKV({ id: "aapka-jyotish" });
    // Touch one method to make sure the native side is really wired.
    instance.getString("__probe__");
    return {
      set: (k, v) => instance.set(k, v),
      getString: (k) => instance.getString(k),
      getStringAsync: async (k) => instance.getString(k) ?? undefined,
      remove: (k) => instance.delete(k),
    };
  } catch {
    return null;
  }
}

function buildAsyncStorageBackend(): StorageBackend {
  return {
    set: (k, v) => {
      AsyncStorage.setItem(k, v).catch((e) => console.warn("[storage] set", e));
    },
    getString: () => undefined, // sync read not possible on AsyncStorage
    getStringAsync: async (k) => {
      try {
        const v = await AsyncStorage.getItem(k);
        return v ?? undefined;
      } catch (e) {
        console.warn("[storage] get", e);
        return undefined;
      }
    },
    remove: (k) => {
      AsyncStorage.removeItem(k).catch((e) => console.warn("[storage] remove", e));
    },
  };
}

const mmkv = buildMmkvBackend();
export const usingMMKV = mmkv !== null;
export const storage: StorageBackend = mmkv ?? buildAsyncStorageBackend();

console.log(
  usingMMKV
    ? "[storage] using MMKV"
    : "[storage] using AsyncStorage fallback (Expo Go)"
);
