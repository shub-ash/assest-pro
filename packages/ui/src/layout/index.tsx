import React from "react";
import { Layout, Menu, theme } from "antd";
import { Outlet, useLocation } from "react-router-dom";

const { Header, Sider, Content } = Layout;

interface MainWrapperProps {
  logo?: string;
  title?: string;
  sidebarItems: any;
}

export const MainWrapper: React.FC<MainWrapperProps> = ({
  logo,
  sidebarItems,
}) => {
  const location = useLocation();
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  return (
    <Layout
      style={{ minHeight: "100vh", height: "100vh", overflowY: "hidden" }}
    >
      {/* Header */}
      <Header className="bg-[#a43838]!  py-3! h-fit!">
        {logo && <img src={logo} alt="logo" />}
      </Header>

      {/* Sidebar + Content */}
      <Layout>
        <Sider width={220}>
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            defaultOpenKeys={["customers", "billing"]}
            style={{ height: "100%", borderInlineEnd: 0, paddingTop: "1rem" }}
            items={sidebarItems}
          />
        </Sider>

        {/* Main Content */}
        <Layout style={{ padding: "24px", background: "#f5f6fa" }}>
          <Content
            style={{
              background: "#fff",
              padding: 24,
              borderRadius: 8,
              minHeight: "calc(100vh - 120px)",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            }}
          >
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default MainWrapper;
