import { createContext, useContext, useEffect, useState } from "react";
import { ConfigProvider } from "antd";

type ThemeMode = "light" | "dark";

const ThemeContext = createContext<{
  mode: ThemeMode;
  toggle: () => void;
}>({ mode: "light", toggle: () => {} });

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

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [mode, setMode] = useState<ThemeMode>("light");

  const toggle = () => setMode((prev) => (prev === "light" ? "dark" : "light"));

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", mode);
  }, [mode]);

  return (
    <ConfigProvider theme={themeConfig}>
      <ThemeContext.Provider value={{ mode, toggle }}>
        {children}
      </ThemeContext.Provider>
    </ConfigProvider>
  );
};
