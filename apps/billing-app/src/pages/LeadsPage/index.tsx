import { useState } from "react";
import { Table, Button, Modal, Form, Input, Select, Space, Tag } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";

const sources = ["Referral", "Website", "Ad", "Social Media"];

export default function LeadsPage() {
  const [leads, setLeads] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@demo.com",
      source: "Website",
      status: "New",
    },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form] = Form.useForm();
  const columns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    {
      title: "Source",
      dataIndex: "source",
      key: "source",
      render: (src: string) => <Tag color="blue">{src}</Tag>,
    },
    { title: "Status", dataIndex: "status", key: "status" },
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
              setLeads((prev) => prev.filter((c) => c.id !== record.id))
            }
          />
        </Space>
      ),
    },
  ];
  const handleSubmit = (values: any) => {
    if (editing)
      setLeads((prev) =>
        prev.map((l) => (l.id === editing.id ? { ...editing, ...values } : l))
      );
    else setLeads((prev) => [{ ...values, id: Date.now() }, ...prev]);
    setIsModalOpen(false);
    form.resetFields();
    setEditing(null);
  };

  const leadSources = [
    "Referral",
    "Website",
    "Ad",
    "Social Media",
    "Email Campaign",
    "Event",
    "Partner",
  ];
  const leadStatuses = [
    "New",
    "Contacted",
    "Qualified",
    "Lost",
    "Customer",
    "Archived",
  ];
  const priorities = ["Low", "Medium", "High"];
  const owners = ["Unassigned", "Cynthia", "Alex", "Meera"]; // Replace with your team/users
  const tagsList = ["VIP", "Follow-Up", "Demo Scheduled", "Hot", "Cold"];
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
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Leads</h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsModalOpen(true)}
        >
          Add Lead
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={leads}
        rowKey="id"
        style={{ marginTop: 16 }}
      />
      <Modal
        title={editing ? "Edit Lead" : "Add Lead"}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          form.resetFields();
          setEditing(null);
        }}
        width={700}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          className="h-[600px] overflow-y-scroll overflow-x-hidden"
        >
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 250 }}>
              <Form.Item name="name" label="Name" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item name="company" label="Company">
                <Input />
              </Form.Item>
              <Form.Item
                name="email"
                label="Email"
                rules={[{ required: true }]}
              >
                <Input type="email" />
              </Form.Item>
              <Form.Item name="phone" label="Phone">
                <Input />
              </Form.Item>
              <Form.Item name="owner" label="Owner / Assigned To">
                <Select
                  options={owners.map((o) => ({ value: o, label: o }))}
                  allowClear
                />
              </Form.Item>
            </div>
            <div style={{ flex: 1, minWidth: 250 }}>
              <Form.Item
                name="source"
                label="Source"
                rules={[{ required: true }]}
              >
                <Select
                  options={leadSources.map((s) => ({ value: s, label: s }))}
                  showSearch
                  allowClear
                />
              </Form.Item>
              <Form.Item
                name="status"
                label="Lead Status"
                rules={[{ required: true }]}
              >
                <Select
                  options={leadStatuses.map((s) => ({ value: s, label: s }))}
                />
              </Form.Item>
              <Form.Item name="stage" label="Lead Stage">
                <Select
                  options={[
                    { value: "Prospecting", label: "Prospecting" },
                    { value: "Qualification", label: "Qualification" },
                    { value: "Review", label: "Review" },
                    { value: "Converted", label: "Converted" },
                  ]}
                  allowClear
                />
              </Form.Item>
              <Form.Item name="priority" label="Priority">
                <Select
                  options={priorities.map((p) => ({ value: p, label: p }))}
                  allowClear
                />
              </Form.Item>
              <Form.Item name="tags" label="Tags">
                <Select mode="tags" placeholder="Add tag(s)">
                  {tagsList.map((t) => (
                    <Select.Option key={t} value={t}>
                      {t}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </div>
          </div>
          <Form.Item name="notes" label="Notes">
            <Input.TextArea
              placeholder="Any extra notes or details..."
              rows={2}
            />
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
