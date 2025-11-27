import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useState } from "react";
import { ConfigProvider } from "antd";
const ThemeContext = createContext({ mode: "light", toggle: () => { } });
export const useTheme = () => useContext(ThemeContext);
const themeConfig = {
    token: {
        colorPrimary: "#a43838",
        colorInfo: "#a43838",
    },
    components: {
        Button: {
            borderColorDisabled: "#a43838",
        },
    },
};
export const ThemeProvider = ({ children }) => {
    const [mode, setMode] = useState("light");
    const toggle = () => setMode((prev) => (prev === "light" ? "dark" : "light"));
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", mode);
    }, [mode]);
    return (_jsx(ConfigProvider, { theme: themeConfig, children: _jsx(ThemeContext.Provider, { value: { mode, toggle }, children: children }) }));
};
