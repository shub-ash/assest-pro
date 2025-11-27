import { useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  Space,
  Tag,
  Divider,
  Upload,
  Row,
  Col,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UploadOutlined,
} from "@ant-design/icons";

const statuses = ["Active", "Inactive", "Prospect"];

export default function CustomersPage() {
  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: "ACME Corp",
      email: "info@acme.com",
      phone: "555-1234",
      status: "Active",
    },
    {
      id: 2,
      name: "Globex",
      email: "contact@globex.com",
      phone: "555-5678",
      status: "Prospect",
    },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form] = Form.useForm();
  const columns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Phone", dataIndex: "phone", key: "phone" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (st: string) => (
        <Tag color={st === "Active" ? "green" : "blue"}>{st}</Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: any) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => {
              setEditing(record);
              form.setFieldsValue(record);
              setIsModalOpen(true);
            }}
          />
          <Button
            type="link"
            icon={<DeleteOutlined />}
            onClick={() =>
              setCustomers((prev) => prev.filter((c) => c.id !== record.id))
            }
          />
        </Space>
      ),
    },
  ];

  const owners = ["Unassigned", "Alice Smith", "Bob Jones", "You"];
  const customerTypes = ["Individual", "Company"];
  const tiers = ["Gold", "Silver", "Bronze", "Enterprise", "SMB"];
  const sources = [
    "Referral",
    "Website",
    "Event",
    "Advertisement",
    "Email",
    "Phone",
    "Outbound",
  ];
  const industries = ["IT", "Finance", "Healthcare", "Retail", "Education"];
  const tagsList = ["VIP", "Contract", "Discount", "Potential Churn"];
  const statuses = ["Active", "Inactive", "Prospect", "Lost"];
  const handleSubmit = (values: any) => {
    if (editing)
      setCustomers((prev) =>
        prev.map((c) => (c.id === editing.id ? { ...editing, ...values } : c))
      );
    else setCustomers((prev) => [{ ...values, id: Date.now() }, ...prev]);
    setIsModalOpen(false);
    form.resetFields();
    setEditing(null);
  };
  return (
    <div>
      <div
        style={{
          marginBottom: 16,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Customers</h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsModalOpen(true)}
        >
          Add Customer
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={customers}
        rowKey="id"
        style={{ marginTop: 16 }}
      />
      <Modal
        title={editing ? "Edit Customer" : "Add Customer"}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          form.resetFields();
          setEditing(null);
        }}
        footer={null}
        width={700}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          className="h-[600px] overflow-y-scroll overflow-x-hidden"
        >
          <Divider orientation="left" style={{ color: "#888" }}>
            Basic Info
          </Divider>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="name" label="Name" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="company" label="Company Name">
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="email"
                label="Email"
                rules={[{ required: true }]}
              >
                <Input type="email" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="phone" label="Primary Phone">
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="owner" label="Owner / Assigned To">
                <Select options={owners.map((o) => ({ value: o, label: o }))} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="customer_type" label="Customer Type">
                <Select
                  options={customerTypes.map((o) => ({ value: o, label: o }))}
                />
              </Form.Item>
            </Col>
          </Row>

          <Divider orientation="left" style={{ color: "#888" }}>
            Business & CRM
          </Divider>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="tier" label="Tier / Segment">
                <Select options={tiers.map((t) => ({ value: t, label: t }))} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="industry" label="Industry">
                <Select
                  options={industries.map((i) => ({ value: i, label: i }))}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="source" label="Source">
                <Select
                  options={sources.map((s) => ({ value: s, label: s }))}
                  showSearch
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="tags" label="Tags">
                <Select
                  mode="tags"
                  options={tagsList.map((t) => ({ value: t, label: t }))}
                />
              </Form.Item>
            </Col>
          </Row>

          <Divider orientation="left" style={{ color: "#888" }}>
            Address & Website
          </Divider>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="address" label="Address">
                <Input />
              </Form.Item>
            </Col>
            <Col span={4}>
              <Form.Item name="city" label="City">
                <Input />
              </Form.Item>
            </Col>
            <Col span={4}>
              <Form.Item name="state" label="State">
                <Input />
              </Form.Item>
            </Col>
            <Col span={4}>
              <Form.Item name="country" label="Country">
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="website" label="Website">
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="status"
                label="Status"
                rules={[{ required: true }]}
              >
                <Select
                  options={statuses.map((s) => ({ value: s, label: s }))}
                />
              </Form.Item>
            </Col>
          </Row>

          <Divider orientation="left" style={{ color: "#888" }}>
            Notes & Attachments
          </Divider>
          <Form.Item name="notes" label="Notes">
            <Input.TextArea rows={2} />
          </Form.Item>
          <Form.Item name="attachments" label="Attachments">
            <Upload beforeUpload={() => false}>
              <Button icon={<UploadOutlined />}>Attach File</Button>
            </Upload>
          </Form.Item>

          <Form.Item>
            <Space style={{ justifyContent: "flex-end", width: "100%" }}>
              <Button
                onClick={() => {
                  setIsModalOpen(false);
                  form.resetFields();
                  setEditing(null);
                }}
              >
                Cancel
              </Button>
              <Button type="primary" htmlType="submit">
                {editing ? "Update" : "Add"}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
