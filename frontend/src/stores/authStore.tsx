import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthState } from "../types";

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      login: (token) => set({ token }),
      logout: () => set({ token: null }),
    }),
    {
      name: "auth-storage",
    }
  )
);

export default useAuthStore;
