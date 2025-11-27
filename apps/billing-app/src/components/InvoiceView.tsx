import { Table, Tag, Divider } from "antd";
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

interface InvoiceItem {
  id?: number | string;
  invoice_id?: number | string;
  description: string;
  quantity: number;
  unit_price: number;
  amount: number;
}

interface InvoiceViewProps {
  invoice?: Invoice;
  items?: InvoiceItem[];
}

const statusColors: Record<string, string> = {
  Draft: "default",
  Sent: "blue",
  Paid: "green",
  Overdue: "red",
  Cancelled: "red",
};

export default function InvoiceView({
  invoice = {
    invoice_number: "INV-1001",
    client_name: "Client A",
    client_email: "client@example.com",
    invoice_date: dayjs().subtract(5, "days").format("YYYY-MM-DD"),
    due_date: dayjs().add(25, "days").format("YYYY-MM-DD"),
    amount: 4200,
    tax: 210,
    total: 4410,
    status: "Paid",
    notes: "Thank you for your business.",
  },
  items = [
    {
      id: "1",
      description: "Consulting Service",
      quantity: 2,
      unit_price: 1500,
      amount: 3000,
    },
    {
      id: "2",
      description: "Design Work",
      quantity: 2,
      unit_price: 600,
      amount: 1200,
    },
  ],
}: InvoiceViewProps) {
  const columns = [
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
      width: 100,
    },
    {
      title: "Unit Price",
      dataIndex: "unit_price",
      key: "unit_price",
      width: 120,
      render: (price: number) => `$${price.toFixed(2)}`,
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      width: 120,
      render: (amount: number) => `$${amount.toFixed(2)}`,
    },
  ];

  return (
    <div style={{ padding: "16px 0" }}>
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <h3 style={{ margin: 0, fontSize: 18 }}>
            Invoice #{invoice.invoice_number}
          </h3>
          <Tag color={statusColors[invoice.status] || "default"}>
            {invoice.status}
          </Tag>
        </div>
      </div>

      <div
        style={{
          background: "#fafafa",
          padding: 16,
          borderRadius: 8,
          marginBottom: 24,
        }}
      >
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
        >
          <div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ color: "#666", fontSize: 12, marginBottom: 4 }}>
                Client
              </div>
              <div style={{ fontWeight: 500 }}>{invoice.client_name}</div>
              {invoice.client_email && (
                <div style={{ fontSize: 14, color: "#666" }}>
                  {invoice.client_email}
                </div>
              )}
            </div>
          </div>
          <div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ color: "#666", fontSize: 12, marginBottom: 4 }}>
                Invoice Date
              </div>
              <div style={{ fontWeight: 500 }}>
                {dayjs(invoice.invoice_date).format("MMM DD, YYYY")}
              </div>
            </div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ color: "#666", fontSize: 12, marginBottom: 4 }}>
                Due Date
              </div>
              <div style={{ fontWeight: 500 }}>
                {dayjs(invoice.due_date).format("MMM DD, YYYY")}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Divider>Line Items</Divider>

      <Table
        columns={columns}
        dataSource={items}
        rowKey="id"
        pagination={false}
        size="small"
        style={{ marginBottom: 24 }}
      />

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
          <strong>${invoice.amount.toFixed(2)}</strong>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <span>Tax:</span>
          <strong>${invoice.tax.toFixed(2)}</strong>
        </div>
        <Divider style={{ margin: "12px 0" }} />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 16,
            fontWeight: 600,
          }}
        >
          <span>Total:</span>
          <span>${invoice.total.toFixed(2)}</span>
        </div>
      </div>

      {invoice.notes && (
        <div>
          <Divider>Notes</Divider>
          <p style={{ color: "#666", whiteSpace: "pre-wrap" }}>
            {invoice.notes}
          </p>
        </div>
      )}
    </div>
  );
}
