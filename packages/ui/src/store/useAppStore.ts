import { create } from "zustand";

type ThemeMode = "light" | "dark";

interface AppState {
  theme: ThemeMode;
  userName: string;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setUserName: (name: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  theme: "light",
  userName: "",
  setTheme: (theme) => set({ theme }),
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "light" ? "dark" : "light",
    })),
  setUserName: (name) => set({ userName: name }),
}));
