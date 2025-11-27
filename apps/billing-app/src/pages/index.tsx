import { useState, useEffect } from "react";
import {
  Card,
  Row,
  Col,
  Statistic,
  Table,
  Tag,
  Typography,
  Divider,
} from "antd";
import {
  DollarOutlined,
  FileTextOutlined,
  AppstoreOutlined,
  RiseOutlined,
} from "@ant-design/icons";

const { Title } = Typography;

type Asset = {
  id: number;
  name: string;
  category: string;
  current_value: number;
  status: string;
};

type Invoice = {
  id: number;
  invoice_number: string;
  client_name: string;
  total: number;
  status: string;
};

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalAssets: 0,
    totalAssetsValue: 0,
    totalInvoices: 0,
    totalRevenue: 0,
    paidInvoices: 0,
    pendingInvoices: 0,
  });
  const [recentInvoices, setRecentInvoices] = useState<Invoice[]>([]);
  const [recentAssets, setRecentAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const dummyAssets: Asset[] = [
      {
        id: 1,
        name: "Laptop",
        category: "Electronics",
        current_value: 1200,
        status: "Active",
      },
      {
        id: 2,
        name: "Office Chair",
        category: "Furniture",
        current_value: 300,
        status: "Maintenance",
      },
      {
        id: 3,
        name: "Projector",
        category: "Electronics",
        current_value: 450,
        status: "Active",
      },
      {
        id: 4,
        name: "Company Car",
        category: "Vehicles",
        current_value: 20000,
        status: "Retired",
      },
      {
        id: 5,
        name: "Desk",
        category: "Furniture",
        current_value: 150,
        status: "Sold",
      },
      {
        id: 6,
        name: "Phone",
        category: "Electronics",
        current_value: 800,
        status: "Active",
      },
    ];

    const dummyInvoices: Invoice[] = [
      {
        id: 1,
        invoice_number: "INV-1001",
        client_name: "Client A",
        total: 5000,
        status: "Paid",
      },
      {
        id: 2,
        invoice_number: "INV-1002",
        client_name: "Client B",
        total: 3500,
        status: "Sent",
      },
      {
        id: 3,
        invoice_number: "INV-1003",
        client_name: "Client C",
        total: 4200,
        status: "Paid",
      },
      {
        id: 4,
        invoice_number: "INV-1004",
        client_name: "Client D",
        total: 2800,
        status: "Draft",
      },
      {
        id: 5,
        invoice_number: "INV-1005",
        client_name: "Client E",
        total: 6300,
        status: "Cancelled",
      },
      {
        id: 6,
        invoice_number: "INV-1006",
        client_name: "Client F",
        total: 1500,
        status: "Paid",
      },
    ];

    const totalAssetsValue = dummyAssets.reduce(
      (sum, asset) => sum + asset.current_value,
      0
    );
    const totalRevenue = dummyInvoices
      .filter((inv) => inv.status === "Paid")
      .reduce((sum, inv) => sum + inv.total, 0);
    const paidInvoices = dummyInvoices.filter(
      (inv) => inv.status === "Paid"
    ).length;
    const pendingInvoices = dummyInvoices.filter((inv) =>
      ["Sent", "Draft"].includes(inv.status)
    ).length;

    setStats({
      totalAssets: dummyAssets.length,
      totalAssetsValue,
      totalInvoices: dummyInvoices.length,
      totalRevenue,
      paidInvoices,
      pendingInvoices,
    });

    setRecentInvoices(dummyInvoices.slice(0, 5));
    setRecentAssets(dummyAssets.slice(0, 5));
    setLoading(false);
  }, []);

  const invoiceColumns = [
    {
      title: "Invoice #",
      dataIndex: "invoice_number",
      key: "invoice_number",
      width: 120,
    },
    { title: "Client", dataIndex: "client_name", key: "client_name" },
    {
      title: "Amount",
      dataIndex: "total",
      key: "total",
      width: 120,
      render: (val: number) => `$${val.toLocaleString()}`,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (status: string) => {
        const colors: Record<string, string> = {
          Draft: "default",
          Sent: "blue",
          Paid: "green",
          Cancelled: "red",
        };
        return <Tag color={colors[status] || "default"}>{status}</Tag>;
      },
    },
  ];

  const assetColumns = [
    { title: "Name", dataIndex: "name", key: "name" },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      width: 120,
      render: (category: string) => <Tag color="blue">{category}</Tag>,
    },
    {
      title: "Value",
      dataIndex: "current_value",
      key: "current_value",
      width: 120,
      render: (val: number) => `$${val.toLocaleString()}`,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (status: string) => {
        const colors: Record<string, string> = {
          Active: "green",
          Maintenance: "orange",
          Retired: "red",
          Sold: "purple",
        };
        return <Tag color={colors[status] || "default"}>{status}</Tag>;
      },
    },
  ];

  return (
    <div>
      <Title level={3}>📊 Business Overview</Title>
      <Divider />

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Assets"
              value={stats.totalAssets}
              prefix={<AppstoreOutlined />}
              loading={loading}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Assets Value"
              value={stats.totalAssetsValue}
              prefix={<DollarOutlined />}
              loading={loading}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Invoices"
              value={stats.totalInvoices}
              prefix={<FileTextOutlined />}
              loading={loading}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Revenue"
              value={stats.totalRevenue}
              prefix={<RiseOutlined />}
              loading={loading}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Paid Invoices"
              value={stats.paidInvoices}
              valueStyle={{ color: "#3f8600" }}
              loading={loading}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Pending Invoices"
              value={stats.pendingInvoices}
              valueStyle={{ color: "#1890ff" }}
              loading={loading}
            />
          </Card>
        </Col>
      </Row>

      <Divider />

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="🧾 Recent Invoices" bordered>
            <Table
              columns={invoiceColumns}
              dataSource={recentInvoices}
              rowKey="id"
              pagination={false}
              loading={loading}
              size="middle"
              bordered
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="📦 Recent Assets" bordered>
            <Table
              columns={assetColumns}
              dataSource={recentAssets}
              rowKey="id"
              pagination={false}
              loading={loading}
              size="middle"
              bordered
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
