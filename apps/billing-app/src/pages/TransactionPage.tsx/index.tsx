import { useState } from "react";
import {
  Tabs,
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  DatePicker,
  Select,
  Space,
  Tag,
  Card,
  Typography,
  Divider,
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";

const { Title } = Typography;
const expenseCategories = ["Travel", "Supplies", "Utilities"];
const incomeSources = ["Sales", "Interest", "Investments"];

export default function TransactionsPage() {
  const [expenses, setExpenses] = useState([
    {
      id: 1,
      description: "Flight",
      amount: 1200,
      date: "2025-11-01",
      category: "Travel",
      type: "Expense",
    },
  ]);
  const [income, setIncome] = useState([
    {
      id: 1,
      description: "Invoice #1001",
      amount: 3500,
      date: "2025-11-02",
      source: "Sales",
      type: "Income",
    },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [type, setType] = useState<"Expense" | "Income">("Expense");
  const [form] = Form.useForm();

  const commonCols = [
    { title: "Description", dataIndex: "description", key: "description" },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (val: number) => <span>${val}</span>,
    },
    { title: "Date", dataIndex: "date", key: "date" },
  ];

  const expenseCols = [
    ...commonCols,
    { title: "Category", dataIndex: "category", key: "category" },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: any) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => {
              setEditing(record);
              setType("Expense");
              form.setFieldsValue(record);
              setIsModalOpen(true);
            }}
          />
          <Button
            icon={<DeleteOutlined />}
            onClick={() =>
              setExpenses((prev) => prev.filter((e) => e.id !== record.id))
            }
          />
        </Space>
      ),
    },
  ];

  const incomeCols = [
    ...commonCols,
    { title: "Source", dataIndex: "source", key: "source" },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: any) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => {
              setEditing(record);
              setType("Income");
              form.setFieldsValue(record);
              setIsModalOpen(true);
            }}
          />
          <Button
            icon={<DeleteOutlined className="color-" />}
            onClick={() =>
              setIncome((prev) => prev.filter((i) => i.id !== record.id))
            }
          />
        </Space>
      ),
    },
  ];

  const handleSubmit = (values: any) => {
    const final = {
      ...values,
      date: values.date.format("YYYY-MM-DD"),
      id: editing ? editing.id : Date.now(),
      type,
    };
    if (type === "Expense") {
      editing
        ? setExpenses((prev) =>
            prev.map((e) => (e.id === editing.id ? final : e))
          )
        : setExpenses((prev) => [final, ...prev]);
    } else {
      editing
        ? setIncome((prev) =>
            prev.map((i) => (i.id === editing.id ? final : i))
          )
        : setIncome((prev) => [final, ...prev]);
    }
    setIsModalOpen(false);
    setEditing(null);
    form.resetFields();
  };

  return (
    <Card style={{ margin: 24 }}>
      <Space
        style={{
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          marginBottom: 16,
        }}
      >
        <Title level={3} style={{ margin: 0 }}>
          Financial Transactions
        </Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setIsModalOpen(true);
            setEditing(null);
          }}
        >
          Add Transaction
        </Button>
      </Space>

      <Divider />

      <Tabs
        defaultActiveKey="Expense"
        onChange={(key) => {
          setType(key as "Expense" | "Income");
          setEditing(null);
          form.resetFields();
        }}
        items={[
          {
            key: "Expense",
            label: <Tag color="#a43838">Expenses</Tag>,
            children: (
              <Table
                columns={expenseCols}
                dataSource={expenses}
                rowKey="id"
                bordered
                pagination={{ pageSize: 5 }}
              />
            ),
          },
          {
            key: "Income",
            label: <Tag color="#a43838">Income</Tag>,
            children: (
              <Table
                columns={incomeCols}
                dataSource={income}
                rowKey="id"
                bordered
                pagination={{ pageSize: 5 }}
              />
            ),
          },
        ]}
      />

      <Modal
        title={
          editing
            ? type === "Expense"
              ? "Edit Expense"
              : "Edit Income"
            : type === "Expense"
            ? "Add Expense"
            : "Add Income"
        }
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          form.resetFields();
          setEditing(null);
        }}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true }]}
          >
            <Input placeholder="e.g. Office Rent" />
          </Form.Item>
          <Form.Item name="amount" label="Amount" rules={[{ required: true }]}>
            <InputNumber
              style={{ width: "100%" }}
              min={0}
              placeholder="Enter amount"
            />
          </Form.Item>
          <Form.Item name="date" label="Date" rules={[{ required: true }]}>
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
          {type === "Expense" && (
            <Form.Item
              name="category"
              label="Category"
              rules={[{ required: true }]}
            >
              <Select placeholder="Select category">
                {expenseCategories.map((ctg) => (
                  <Select.Option key={ctg} value={ctg}>
                    {ctg}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          )}
          {type === "Income" && (
            <Form.Item
              name="source"
              label="Source"
              rules={[{ required: true }]}
            >
              <Select placeholder="Select source">
                {incomeSources.map((src) => (
                  <Select.Option key={src} value={src}>
                    {src}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          )}
          <Form.Item>
            <Space style={{ justifyContent: "flex-end", width: "100%" }}>
              <Button
                onClick={() => {
                  setIsModalOpen(false);
                  setEditing(null);
                  form.resetFields();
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
    </Card>
  );
}
