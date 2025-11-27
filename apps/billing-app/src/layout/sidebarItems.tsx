import {
  FileTextOutlined,
  AppstoreOutlined,
  UserOutlined,
  DashboardOutlined,
  ReadOutlined,
  TeamOutlined,
  RedEnvelopeOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";

export const getBillingSidebarItems = (
  navigate: (path: string) => void
): MenuProps["items"] => [
  {
    key: "/",
    icon: <DashboardOutlined />,
    label: "Dashboard",
    onClick: () => navigate("/"),
  },
  {
    key: "Assets",
    icon: <AppstoreOutlined />,
    label: "Assets",
    children: [
      {
        key: "/assets",
        label: "Assets",
        onClick: () => navigate("/assets"),
      },
    ],
  },
  {
    key: "Invoices",
    icon: <FileTextOutlined />,
    label: "Invoices",
    children: [
      {
        key: "/invoices",
        label: "Invoices",
        onClick: () => navigate("/invoices"),
      },
    ],
  },
  {
    key: "/customer",
    icon: <TeamOutlined />,
    label: "Customers",
    onClick: () => navigate("/customer"),
  },
  {
    key: "/leads",
    icon: <ReadOutlined />,
    label: "Leads",
    onClick: () => navigate("/leads"),
  },
  {
    key: "/bills",
    icon: <FileTextOutlined />,
    label: "Transactions",
    onClick: () => navigate("/bills"),
  },

  {
    key: "/vendors",
    icon: <UserOutlined />,
    label: "Vendors",
    onClick: () => navigate("/vendors"),
  },

  {
    key: "/tickets",
    icon: <RedEnvelopeOutlined />,
    label: "Tickets",
    onClick: () => navigate("/tickets"),
  },
];
