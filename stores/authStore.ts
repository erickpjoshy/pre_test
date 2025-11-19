import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { jwtDecode } from "jwt-decode";

// Define JWT payload structure (optional but recommended)
interface JwtPayload {
  exp?: number;
  [key: string]: any;
}

interface AuthStoreState {
  token: string | null;
  setToken: (token: string) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
  getToken: () => string | null;
  isTokenExpired: (token: string) => boolean;
}

const STORAGE_KEY = "PREAMBLE_TOKEN";

export const useAuthStore = create<AuthStoreState>()(
  persist(
    (set, get) => ({
      token: null, // ← Initial state; will be hydrated by persist middleware on client

      // Set token and persist to localStorage
      setToken: (token: string) => {
        if (typeof window !== "undefined") {
          localStorage.setItem(STORAGE_KEY, token);
        }
        set({ token });
      },

      // Clear token and remove from localStorage
      logout: () => {
        if (typeof window !== "undefined") {
          localStorage.removeItem(STORAGE_KEY);
        }
        set({ token: null });
      },

      // Check if token exists and is not expired
      isAuthenticated: () => {
        const token = get().token;
        if (!token) return false;

        try {
          const isExpired = get().isTokenExpired(token);
          if (isExpired) {
            get().logout(); // Auto-logout if expired
            return false;
          }
          return true;
        } catch (error) {
          console.warn("Invalid token detected. Logging out.");
          get().logout();
          return false;
        }
      },

      // Selector to get current token
      getToken: () => get().token,

      // Utility to check if a token is expired
      isTokenExpired: (token: string): boolean => {
        try {
          const decoded = jwtDecode<JwtPayload>(token);
          const currentTime = Date.now() / 1000;
          return !decoded.exp || decoded.exp < currentTime;
        } catch {
          return true; // Treat decode errors as expired/invalid
        }
      },
    }),
    {
      name: STORAGE_KEY, // ← Use consistent key
      storage: createJSONStorage(() => (typeof window !== "undefined" ? localStorage : {
        getItem: () => null,
        setItem: () => {},
        removeItem: () => {}
      })),
      partialize: (state) => ({ token: state.token }),
      // Optional: Skip server hydration if needed (not usually necessary)
      // skipHydration: typeof window === "undefined",
    }
  )
);