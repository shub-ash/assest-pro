import { useState, useEffect } from "react";
import {
  Form,
  Input,
  DatePicker,
  InputNumber,
  Button,
  Space,
  Select,
  Divider,
  Table,
  message,
} from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

interface Invoice {
  id?: number | string;
  invoice_number: string;
  client_name: string;
  client_email?: string;
  invoice_date: string;
  due_date: string;
  amount: number;
  tax: number;
  total: number;
  status: string;
  notes?: string;
}

interface InvoiceFormProps {
  invoice: Invoice | null;
  onSuccess: (invoice: Invoice) => void;
  onCancel: () => void;
}

interface LineItem {
  key: string;
  description: string;
  quantity: number;
  unit_price: number;
  amount: number;
}

const statuses = ["Draft", "Sent", "Paid", "Overdue", "Cancelled"];

export default function InvoiceForm({
  invoice,
  onSuccess,
  onCancel,
}: InvoiceFormProps) {
  const [form] = Form.useForm();
  const [lineItems, setLineItems] = useState<LineItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (invoice) {
      form.setFieldsValue({
        ...invoice,
        invoice_date: invoice.invoice_date ? dayjs(invoice.invoice_date) : null,
        due_date: invoice.due_date ? dayjs(invoice.due_date) : null,
        tax: invoice.tax || 0,
        notes: invoice.notes || "",
      });
      fetchInvoiceItems();
    } else {
      generateInvoiceNumber();
      setLineItems([]);
      form.resetFields();
      form.setFieldsValue({
        tax: 0,
        status: "Draft",
        invoice_date: dayjs(),
        due_date: dayjs().add(30, "days"),
      });
    }
  }, [invoice]);

  const fetchInvoiceItems = () => {
    // Dummy items for demo - replace with backend call if needed
    if (!invoice) return;

    // Example: simulate fetching items for existing invoice
    const dummyItems: LineItem[] = [
      {
        key: "1",
        description: "Consulting Service",
        quantity: 2,
        unit_price: 1500,
        amount: 3000,
      },
      {
        key: "2",
        description: "Design Work",
        quantity: 1,
        unit_price: 1200,
        amount: 1200,
      },
    ];

    setLineItems(dummyItems);
  };

  const generateInvoiceNumber = () => {
    // Dummy invoice number generation: INV-1000 + random number
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    form.setFieldsValue({ invoice_number: `INV-${randomNum}` });
  };

  const addLineItem = () => {
    const newItem: LineItem = {
      key: Date.now().toString(),
      description: "",
      quantity: 1,
      unit_price: 0,
      amount: 0,
    };
    setLineItems([...lineItems, newItem]);
  };

  const removeLineItem = (key: string) => {
    setLineItems(lineItems.filter((item) => item.key !== key));
  };

  const updateLineItem = (key: string, field: keyof LineItem, value: any) => {
    const updatedItems = lineItems.map((item) => {
      if (item.key === key) {
        const updated = { ...item, [field]: value };
        if (field === "quantity" || field === "unit_price") {
          updated.amount = updated.quantity * updated.unit_price;
        }
        return updated;
      }
      return item;
    });
    setLineItems(updatedItems);
  };

  const calculateTotals = () => {
    const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
    const taxRate = form.getFieldValue("tax") || 0;
    const tax = (subtotal * taxRate) / 100;
    const total = subtotal + tax;
    return { subtotal, tax, total };
  };

  const handleSubmit = (values: any) => {
    if (lineItems.length === 0) {
      message.error("Please add at least one line item");
      return;
    }
    setLoading(true);

    // Prepare invoice data including totals
    const { subtotal, tax, total } = calculateTotals();
    const invoiceData: Invoice = {
      id: invoice?.id || Date.now().toString(),
      invoice_number: values.invoice_number,
      client_name: values.client_name,
      client_email: values.client_email || "",
      invoice_date: values.invoice_date
        ? dayjs(values.invoice_date).format("YYYY-MM-DD")
        : "",
      due_date: values.due_date
        ? dayjs(values.due_date).format("YYYY-MM-DD")
        : "",
      amount: subtotal,
      tax,
      total,
      status: values.status,
      notes: values.notes || "",
    };

    // Simulate API save by returning to parent after short delay
    setTimeout(() => {
      setLoading(false);
      message.success(
        invoice
          ? "Invoice updated successfully"
          : "Invoice created successfully"
      );
      onSuccess(invoiceData);
    }, 800);
  };

  const { subtotal, tax, total } = calculateTotals();

  const itemColumns = [
    {
      title: "Description",
      key: "description",
      width: "40%",
      render: (_: any, record: LineItem) => (
        <Input
          value={record.description}
          onChange={(e) =>
            updateLineItem(record.key, "description", e.target.value)
          }
          placeholder="Item description"
        />
      ),
    },
    {
      title: "Quantity",
      key: "quantity",
      width: "15%",
      render: (_: any, record: LineItem) => (
        <InputNumber
          value={record.quantity}
          onChange={(value) =>
            updateLineItem(record.key, "quantity", value || 0)
          }
          min={0}
          style={{ width: "100%" }}
        />
      ),
    },
    {
      title: "Unit Price",
      key: "unit_price",
      width: "20%",
      render: (_: any, record: LineItem) => (
        <InputNumber
          value={record.unit_price}
          onChange={(value) =>
            updateLineItem(record.key, "unit_price", value || 0)
          }
          min={0}
          prefix="$"
          style={{ width: "100%" }}
        />
      ),
    },
    {
      title: "Amount",
      key: "amount",
      width: "20%",
      render: (_: any, record: LineItem) => `$${record.amount.toFixed(2)}`,
    },
    {
      title: "",
      key: "actions",
      width: "5%",
      render: (_: any, record: LineItem) => (
        <Button
          type="link"
          icon={<DeleteOutlined />}
          onClick={() => removeLineItem(record.key)}
        />
      ),
    },
  ];

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      initialValues={{
        status: "Draft",
        invoice_date: dayjs(),
        due_date: dayjs().add(30, "days"),
        tax: 0,
      }}
      className="h-[600px] overflow-y-scroll"
    >
      <Form.Item
        name="invoice_number"
        label="Invoice Number"
        rules={[{ required: true, message: "Please enter invoice number" }]}
      >
        <Input placeholder="INV-1000" />
      </Form.Item>

      <Form.Item
        name="client_name"
        label="Client Name"
        rules={[{ required: true, message: "Please enter client name" }]}
      >
        <Input placeholder="Enter client name" />
      </Form.Item>

      <Form.Item name="client_email" label="Client Email">
        <Input type="email" placeholder="client@example.com" />
      </Form.Item>

      <Space style={{ width: "100%" }} size="large">
        <Form.Item
          name="invoice_date"
          label="Invoice Date"
          style={{ marginBottom: 0 }}
        >
          <DatePicker />
        </Form.Item>

        <Form.Item name="due_date" label="Due Date" style={{ marginBottom: 0 }}>
          <DatePicker />
        </Form.Item>

        <Form.Item
          name="status"
          label="Status"
          style={{ marginBottom: 0 }}
          rules={[{ required: true, message: "Please select status" }]}
        >
          <Select style={{ width: 150 }}>
            {statuses.map((status) => (
              <Select.Option key={status} value={status}>
                {status}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
      </Space>

      <Divider orientation="left">Line Items</Divider>

      <Table
        columns={itemColumns}
        dataSource={lineItems}
        pagination={false}
        size="small"
        style={{ marginBottom: 16 }}
      />

      <Button
        type="dashed"
        onClick={addLineItem}
        icon={<PlusOutlined />}
        style={{ width: "100%", marginBottom: 16 }}
      >
        Add Line Item
      </Button>

      <div
        style={{
          background: "#f5f5f5",
          padding: 16,
          borderRadius: 8,
          marginBottom: 16,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <span>Subtotal:</span>
          <strong>${subtotal.toFixed(2)}</strong>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 8,
            alignItems: "center",
          }}
        >
          <span>Tax (%):</span>
          <Form.Item name="tax" style={{ marginBottom: 0 }}>
            <InputNumber
              min={0}
              max={100}
              style={{ width: 100 }}
              onChange={() => form.submit()}
            />
          </Form.Item>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 16,
            fontWeight: 600,
          }}
        >
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <Form.Item name="notes" label="Notes">
        <Input.TextArea
          rows={3}
          placeholder="Additional notes or payment terms"
        />
      </Form.Item>

      <Form.Item style={{ marginBottom: 0, marginTop: 24 }}>
        <Space style={{ width: "100%", justifyContent: "flex-end" }}>
          <Button onClick={onCancel}>Cancel</Button>
          <Button type="primary" htmlType="submit" loading={loading}>
            {invoice ? "Update Invoice" : "Create Invoice"}
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
}
