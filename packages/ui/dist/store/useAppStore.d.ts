type ThemeMode = "light" | "dark";
interface AppState {
    theme: ThemeMode;
    userName: string;
    setTheme: (theme: ThemeMode) => void;
    toggleTheme: () => void;
    setUserName: (name: string) => void;
}
export declare const useAppStore: import("zustand").UseBoundStore<import("zustand").StoreApi<AppState>>;
export {};
