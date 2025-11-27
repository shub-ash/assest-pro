import { create } from "zustand";
export const useAppStore = create((set) => ({
    theme: "light",
    userName: "",
    setTheme: (theme) => set({ theme }),
    toggleTheme: () => set((state) => ({
        theme: state.theme === "light" ? "dark" : "light",
    })),
    setUserName: (name) => set({ userName: name }),
}));
