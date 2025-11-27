type ThemeMode = "light" | "dark";
export declare const useTheme: () => {
    mode: ThemeMode;
    toggle: () => void;
};
export declare const ThemeProvider: ({ children }: {
    children: React.ReactNode;
}) => import("react/jsx-runtime").JSX.Element;
export {};
