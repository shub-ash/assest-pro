import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Layout, Menu, theme } from "antd";
import { Outlet, useLocation } from "react-router-dom";
const { Header, Sider, Content } = Layout;
export const MainWrapper = ({ logo, sidebarItems, }) => {
    const location = useLocation();
    const { token: { colorBgContainer }, } = theme.useToken();
    return (_jsxs(Layout, { style: { minHeight: "100vh", height: "100vh", overflowY: "hidden" }, children: [_jsx(Header, { className: "bg-[#a43838]!  py-3! h-fit!", children: logo && _jsx("img", { src: logo, alt: "logo" }) }), _jsxs(Layout, { children: [_jsx(Sider, { width: 220, children: _jsx(Menu, { mode: "inline", selectedKeys: [location.pathname], defaultOpenKeys: ["customers", "billing"], style: { height: "100%", borderInlineEnd: 0, paddingTop: "1rem" }, items: sidebarItems }) }), _jsx(Layout, { style: { padding: "24px", background: "#f5f6fa" }, children: _jsx(Content, { style: {
                                background: "#fff",
                                padding: 24,
                                borderRadius: 8,
                                minHeight: "calc(100vh - 120px)",
                                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                            }, children: _jsx(Outlet, {}) }) })] })] }));
};
export default MainWrapper;
