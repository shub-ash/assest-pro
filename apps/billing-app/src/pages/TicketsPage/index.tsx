import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  message,
  Space,
  Tag,
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

type Ticket = {
  id: string;
  ticket_number: string;
  title: string;
  description?: string;
  category: string;
  priority: string;
  status: string;
  created_at: string;
};

const priorities = ["Low", "Medium", "High", "Critical"];
const statuses = ["Open", "In Progress", "Resolved", "Closed"];
const categories = [
  "General",
  "Technical",
  "Billing",
  "Feature Request",
  "Bug Report",
  "Other",
];

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [lastId, setLastId] = useState(1000);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);
  const [form] = Form.useForm();

  // Simulate fetching tickets (from local state)
  useEffect(() => {
    // If you want, you could persist tickets to localStorage here
    setLoading(false);
  }, []);

  // Generate ticket numbers ("TKT-1000", ...). Always +1 from last.
  const generateTicketNumber = () => {
    if (!tickets.length) return "TKT-1000";
    const lastNum = Math.max(
      ...tickets.map((t) => parseInt(t.ticket_number.replace("TKT-", ""), 10))
    );
    return `TKT-${lastNum + 1}`;
  };

  const handleSubmit = (values: any) => {
    let newTicket: Ticket = {
      ...values,
      id: editingTicket ? editingTicket.id : (lastId + 1).toString(),
      ticket_number: editingTicket
        ? editingTicket.ticket_number
        : generateTicketNumber(),
      created_at: editingTicket
        ? editingTicket.created_at
        : new Date().toISOString(),
    };

    if (editingTicket) {
      setTickets((ts) =>
        ts.map((t) => (t.id === editingTicket.id ? newTicket : t))
      );
    } else {
      setTickets((ts) => [newTicket, ...ts]);
      setLastId(lastId + 1);
    }

    setIsModalOpen(false);
    form.resetFields();
    setEditingTicket(null);
  };

  const handleEdit = (ticket: Ticket) => {
    setEditingTicket(ticket);
    form.setFieldsValue(ticket);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setTickets((ts) => ts.filter((t) => t.id !== id));
    message.success("Ticket deleted!");
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    form.resetFields();
    setEditingTicket(null);
  };

  const columns = [
    {
      title: "Ticket #",
      dataIndex: "ticket_number",
      key: "ticket_number",
      width: 120,
    },
    { title: "Title", dataIndex: "title", key: "title", width: 200 },
    {
      title: "Priority",
      dataIndex: "priority",
      key: "priority",
      width: 100,
      render: (priority: string) => {
        const colors: Record<string, string> = {
          Low: "blue",
          Medium: "orange",
          High: "red",
          Critical: "volcano",
        };
        return <Tag color={colors[priority] || "default"}>{priority}</Tag>;
      },
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      width: 120,
      render: (category: string) => <Tag color="cyan">{category}</Tag>,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 120,
      render: (status: string) => {
        const colors: Record<string, string> = {
          Open: "blue",
          "In Progress": "orange",
          Resolved: "green",
          Closed: "default",
        };
        return <Tag color={colors[status] || "default"}>{status}</Tag>;
      },
    },
    {
      title: "Created",
      dataIndex: "created_at",
      key: "created_at",
      width: 120,
      render: (date: string) => dayjs(date).format("MMM DD, YYYY"),
    },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      fixed: "right" as const,
      render: (_: any, record: Ticket) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          />
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          />
        </Space>
      ),
    },
  ];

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
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Tickets</h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsModalOpen(true)}
        >
          Create Ticket
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={tickets}
        rowKey="id"
        loading={loading}
        scroll={{ x: 1200 }}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingTicket ? "Edit Ticket" : "Create New Ticket"}
        open={isModalOpen}
        onCancel={handleModalClose}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            priority: "Medium",
            status: "Open",
            category: "General",
          }}
        >
          <Form.Item
            name="title"
            label="Title"
            rules={[{ required: true, message: "Please enter ticket title" }]}
          >
            <Input placeholder="Enter ticket title" />
          </Form.Item>

          <Form.Item name="description" label="Description">
            <Input.TextArea rows={4} placeholder="Enter ticket description" />
          </Form.Item>

          <Form.Item
            name="category"
            label="Category"
            rules={[{ required: true, message: "Please select category" }]}
          >
            <Select>
              {categories.map((cat) => (
                <Select.Option key={cat} value={cat}>
                  {cat}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="priority"
            label="Priority"
            rules={[{ required: true, message: "Please select priority" }]}
          >
            <Select>
              {priorities.map((priority) => (
                <Select.Option key={priority} value={priority}>
                  {priority}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: "Please select status" }]}
          >
            <Select>
              {statuses.map((status) => (
                <Select.Option key={status} value={status}>
                  {status}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, marginTop: 24 }}>
            <Space style={{ width: "100%", justifyContent: "flex-end" }}>
              <Button onClick={handleModalClose}>Cancel</Button>
              <Button type="primary" htmlType="submit">
                {editingTicket ? "Update" : "Create"}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
