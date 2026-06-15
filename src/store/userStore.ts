import { create } from "zustand";

import { safeJsonParse } from "../utils/validation";
import { storage } from "./storageStore";

interface UserProfile {
  name: string;
  dob: string;
  tob: string;
  pob: string;
  zodiacSign: string;
  isPremium: boolean;
}

interface UserStore {
  profile: UserProfile | null;
  isOnboarded: boolean;
  isLoaded: boolean;
  setProfile: (profile: UserProfile) => void;
  setOnboarded: () => void;
  setPremium: (val: boolean) => void;
  loadUser: () => Promise<void>;
}

export const useUserStore = create<UserStore>((set) => ({
  profile: null,
  isOnboarded: false,
  isLoaded: false,
  setProfile: (profile) => {
    storage.set("user_profile", JSON.stringify(profile));
    set({ profile });
  },
  setOnboarded: () => {
    storage.set("is_onboarded", "true");
    set({ isOnboarded: true });
  },
  setPremium: (val) => {
    set((state) => ({
      profile: state.profile ? { ...state.profile, isPremium: val } : null,
    }));
  },
  loadUser: async () => {
    const raw = await storage.getStringAsync("user_profile");
    const onboarded = await storage.getStringAsync("is_onboarded");
    // Corrupted profile JSON must not crash app boot — reset that key.
    const profile = safeJsonParse<UserProfile | null>(raw, null);
    if (raw && profile === null) storage.remove("user_profile");
    set({
      profile,
      isOnboarded: onboarded === "true",
      isLoaded: true,
    });
  },
}));
