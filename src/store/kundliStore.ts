import { create } from "zustand";

import { safeJsonParse } from "../utils/validation";
import { storage } from "./storageStore";

export interface SavedKundli {
  id: string;          // timestamp-based unique id
  name: string;
  dob: string;         // YYYY-MM-DD
  tob: string;         // HH:mm
  pob: string;
  lat: number;
  lon: number;
  lagnaRashi: number;  // 0..11
  moonRashi: number;
  sunRashi: number;
  moonNakshatra: number;
  moonNakshatraPada: number;
  createdAt: number;
}

interface KundliStore {
  list: SavedKundli[];
  isLoaded: boolean;
  loadAll: () => Promise<void>;
  add: (k: Omit<SavedKundli, "id" | "createdAt">) => SavedKundli;
  remove: (id: string) => void;
  getById: (id: string) => SavedKundli | undefined;
}

const STORAGE_KEY = "saved_kundlis";

function persist(list: SavedKundli[]) {
  storage.set(STORAGE_KEY, JSON.stringify(list));
}

export const useKundliStore = create<KundliStore>((set, get) => ({
  list: [],
  isLoaded: false,
  loadAll: async () => {
    const raw = await storage.getStringAsync(STORAGE_KEY);
    // Corrupted JSON in storage must never crash the app. Reset that key
    // and continue with an empty list.
    const parsed = safeJsonParse<SavedKundli[]>(raw, []);
    if (raw && !Array.isArray(parsed)) {
      storage.remove(STORAGE_KEY);
    }
    set({
      list: Array.isArray(parsed) ? parsed : [],
      isLoaded: true,
    });
  },
  add: (k) => {
    const entry: SavedKundli = {
      ...k,
      id: `k_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      createdAt: Date.now(),
    };
    const list = [entry, ...get().list];
    persist(list);
    set({ list });
    return entry;
  },
  remove: (id) => {
    const list = get().list.filter((x) => x.id !== id);
    persist(list);
    set({ list });
  },
  getById: (id) => get().list.find((k) => k.id === id),
}));
