// types.ts

export interface Invoice {
  id?: number | string; // Can be number or string for demo/local
  invoice_number: string;
  client_name: string;
  client_email?: string;
  invoice_date: string; // ISO date string, e.g. '2025-11-13'
  due_date: string; // ISO date string
  amount: number; // Subtotal before tax
  tax: number; // Tax amount
  total: number; // Final total (subtotal + tax)
  status: string; // 'Draft' | 'Sent' | 'Paid' | 'Overdue' | 'Cancelled'
  notes?: string;
  created_at?: string; // Optional: for sorting/listing
  updated_at?: string; // Optional
}

export interface InvoiceItem {
  id?: number | string; // Item ID for Table rowKey
  invoice_id?: number | string; // Associated invoice
  description: string;
  quantity: number;
  unit_price: number; // Price per unit
  amount: number; // quantity * unit_price
}
