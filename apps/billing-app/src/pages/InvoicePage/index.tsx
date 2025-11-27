import { useState, useEffect } from "react";
import { Table, Button, Modal, message, Space, Tag } from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import type { Invoice, InvoiceItem } from "../../components/types"; // Replace with your actual type imports
import InvoiceForm from "../../components/InvoiceForm";
import InvoiceView from "../../components/InvoiceView";

const statuses = ["Draft", "Sent", "Paid", "Overdue", "Cancelled"];

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
  const [viewingInvoice, setViewingInvoice] = useState<Invoice | null>(null);
  const [viewingItems, setViewingItems] = useState<InvoiceItem[]>([]);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = () => {
    setLoading(true);
    // Dummy invoices data
    const dummyInvoices: Invoice[] = [
      {
        id: 1,
        invoice_number: "INV-1001",
        client_name: "Client A",
        invoice_date: "2025-10-01",
        due_date: "2025-10-31",
        amount: 5000,
        tax: 250,
        total: 5250,
        status: "Paid",
        created_at: "2025-10-01T08:00:00Z",
        updated_at: "2025-10-15T08:00:00Z",
      },
      {
        id: 2,
        invoice_number: "INV-1002",
        client_name: "Client B",
        invoice_date: "2025-10-10",
        due_date: "2025-11-09",
        amount: 3000,
        tax: 180,
        total: 3180,
        status: "Sent",
        created_at: "2025-10-10T08:00:00Z",
        updated_at: "2025-10-10T08:00:00Z",
      },
      {
        id: 3,
        invoice_number: "INV-1003",
        client_name: "Client C",
        invoice_date: "2025-09-20",
        due_date: "2025-10-20",
        amount: 7000,
        tax: 350,
        total: 7350,
        status: "Overdue",
        created_at: "2025-09-20T08:00:00Z",
        updated_at: "2025-10-21T08:00:00Z",
      },
    ];
    setTimeout(() => {
      setInvoices(dummyInvoices);
      setLoading(false);
    }, 500);
  };

  const handleEdit = (invoice: Invoice) => {
    setEditingInvoice(invoice);
    setIsModalOpen(true);
  };

  const handleView = (invoice: Invoice) => {
    // Dummy invoice items for viewing
    const dummyItems: InvoiceItem[] = [
      {
        id: 1,
        invoice_id: invoice.id,
        description: "Service A",
        quantity: 2,
        unit_price: 1000,
        amount: 2000,
      },
      {
        id: 2,
        invoice_id: invoice.id,
        description: "Service B",
        quantity: 1,
        unit_price: 3000,
        amount: 3000,
      },
    ];
    setViewingInvoice(invoice);
    setViewingItems(dummyItems);
    setIsViewModalOpen(true);
  };

  const handleDelete = (id: number) => {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
    message.success("Invoice deleted successfully");
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingInvoice(null);
  };

  const handleViewModalClose = () => {
    setIsViewModalOpen(false);
    setViewingInvoice(null);
    setViewingItems([]);
  };

  const handleSuccess = (updatedInvoice: Invoice) => {
    if (editingInvoice) {
      // Update existing invoice in list
      setInvoices((prev) =>
        prev.map((inv) => (inv.id === updatedInvoice.id ? updatedInvoice : inv))
      );
      message.success("Invoice updated successfully");
    } else {
      // Add new invoice to list
      setInvoices((prev) => [updatedInvoice, ...prev]);
      message.success("Invoice created successfully");
    }
    handleModalClose();
  };

  const columns = [
    {
      title: "Invoice #",
      dataIndex: "invoice_number",
      key: "invoice_number",
      width: 120,
    },
    {
      title: "Client Name",
      dataIndex: "client_name",
      key: "client_name",
      width: 180,
    },
    {
      title: "Invoice Date",
      dataIndex: "invoice_date",
      key: "invoice_date",
      width: 120,
      render: (date: string) => dayjs(date).format("MMM DD, YYYY"),
    },
    {
      title: "Due Date",
      dataIndex: "due_date",
      key: "due_date",
      width: 120,
      render: (date: string) => dayjs(date).format("MMM DD, YYYY"),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      width: 120,
      render: (amount: number) => `$${amount.toLocaleString()}`,
    },
    {
      title: "Tax",
      dataIndex: "tax",
      key: "tax",
      width: 100,
      render: (tax: number) => `$${tax.toLocaleString()}`,
    },
    {
      title: "Total",
      dataIndex: "total",
      key: "total",
      width: 120,
      render: (total: number) => (
        <span style={{ fontWeight: 600 }}>${total.toLocaleString()}</span>
      ),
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
          Overdue: "red",
          Cancelled: "red",
        };
        return <Tag color={colors[status] || "default"}>{status}</Tag>;
      },
    },
    {
      title: "Actions",
      key: "actions",
      width: 150,
      fixed: "right" as const,
      render: (_: any, record: Invoice) => (
        <Space>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => handleView(record)}
          />
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          />
          <Button
            type="link"
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id as number)}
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
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Invoices</h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsModalOpen(true)}
        >
          Create Invoice
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={invoices}
        rowKey="id"
        loading={loading}
        scroll={{ x: 1200 }}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingInvoice ? "Edit Invoice" : "Create New Invoice"}
        open={isModalOpen}
        onCancel={handleModalClose}
        footer={null}
        width={800}
        destroyOnClose
      >
        <InvoiceForm
          invoice={editingInvoice}
          onSuccess={handleSuccess}
          onCancel={handleModalClose}
        />
      </Modal>

      <Modal
        title="Invoice Details"
        open={isViewModalOpen}
        onCancel={handleViewModalClose}
        footer={null}
        width={800}
      >
        {viewingInvoice && (
          <InvoiceView invoice={viewingInvoice} items={viewingItems} />
        )}
      </Modal>
    </div>
  );
}
