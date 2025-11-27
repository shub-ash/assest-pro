// import {
//   FileTextOutlined,
//   UserOutlined,
//   DashboardOutlined,
//   SettingOutlined,
//   CreditCardOutlined,
//   BarChartOutlined,
//   LogoutOutlined,
// } from "@ant-design/icons";
// import type { MenuProps } from "antd";

// export const getSidebarItems = (
//   navigate: (path: string) => void
// ): MenuProps["items"] => [
//   {
//     key: "/",
//     icon: <DashboardOutlined />,
//     label: "Dashboard",
//     onClick: () => navigate("/"),
//   },
//   {
//     key: "customers",
//     icon: <UserOutlined />,
//     label: "Customers",
//     children: [
//       {
//         key: "/customers/list",
//         label: "Customer List",
//         onClick: () => navigate("/customers/list"),
//       },
//       {
//         key: "/customers/add",
//         label: "Add Customer",
//         onClick: () => navigate("/customers/add"),
//       },
//     ],
//   },
//   {
//     key: "billing",
//     icon: <FileTextOutlined />,
//     label: "Billing",
//     children: [
//       {
//         key: "/bills/create",
//         label: "Create Bill",
//         onClick: () => navigate("/bills/create"),
//       },
//       {
//         key: "/bills/history",
//         label: "Billing History",
//         onClick: () => navigate("/bills/history"),
//       },
//       {
//         key: "/bills/pending",
//         label: "Pending Bills",
//         onClick: () => navigate("/bills/pending"),
//       },
//     ],
//   },
//   {
//     key: "payments",
//     icon: <CreditCardOutlined />,
//     label: "Payments",
//     children: [
//       {
//         key: "/payments/received",
//         label: "Received",
//         onClick: () => navigate("/payments/received"),
//       },
//       {
//         key: "/payments/refunds",
//         label: "Refunds",
//         onClick: () => navigate("/payments/refunds"),
//       },
//     ],
//   },
//   {
//     key: "reports",
//     icon: <BarChartOutlined />,
//     label: "Reports",
//     children: [
//       {
//         key: "/reports/summary",
//         label: "Summary Report",
//         onClick: () => navigate("/reports/summary"),
//       },
//       {
//         key: "/reports/monthly",
//         label: "Monthly Report",
//         onClick: () => navigate("/reports/monthly"),
//       },
//     ],
//   },
//   { type: "divider" },
//   {
//     key: "/settings",
//     icon: <SettingOutlined />,
//     label: "Settings",
//     onClick: () => navigate("/settings"),
//   },
//   {
//     key: "/logout",
//     icon: <LogoutOutlined />,
//     label: "Logout",
//     onClick: () => navigate("/login"),
//   },
// ];

import {
  FileTextOutlined,
  UserOutlined,
  DashboardOutlined,
  CreditCardOutlined,
  BarChartOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";

export const getBillingSidebarItems = (
  navigate: (path: string) => void
): MenuProps["items"] => [
  {
    key: "/home",
    icon: <DashboardOutlined />,
    label: "Dashboard",
    onClick: () => navigate("/home"),
  },
  {
    key: "customers",
    icon: <UserOutlined />,
    label: "Customers",
    children: [
      {
        key: "/customers/list",
        label: "Customer List",
        onClick: () => navigate("/home"),
      },
      {
        key: "/customers/add",
        label: "Add Customer",
        onClick: () => navigate("/home"),
      },
    ],
  },
  {
    key: "billing",
    icon: <FileTextOutlined />,
    label: "Billing",
    children: [
      {
        key: "/bills/create",
        label: "Create Bill",
        onClick: () => navigate("/home"),
      },
      {
        key: "/bills/history",
        label: "History",
        onClick: () => navigate("/home"),
      },
    ],
  },
  {
    key: "payments",
    icon: <CreditCardOutlined />,
    label: "Payments",
    onClick: () => navigate("/home"),
  },
  {
    key: "reports",
    icon: <BarChartOutlined />,
    label: "Reports",
    onClick: () => navigate("/home"),
  },
  {
    key: "settings",
    icon: <SettingOutlined />,
    label: "Settings",
    onClick: () => navigate("/home"),
  },
];
