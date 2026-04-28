export interface Invoice {
  invoice_number: string | null;
  invoice_date: string | null;
  due_date: string | null;
  currency: string | null;
  vendor: {
    name: string | null;
    address: string | null;
    email: string | null;
    phone: string | null;
    tax_id: string | null;
  };
  customer: {
    name: string | null;
    address: string | null;
    email: string | null;
    phone: string | null;
  };
  line_items: Array<{
    description: string | null;
    quantity: number | null;
    unit_price: number | null;
    total: number | null;
  }>;
  subtotal: number | null;
  tax_amount: number | null;
  tax_rate: number | null;
  discount: number | null;
  total_amount: number | null;
  payment_terms: string | null;
  notes: string | null;
  file_type: string | null;
  confidence_score: number | null;
}

export interface ApiResponse {
  success: boolean;
  data: Invoice;
  provider: string;
  error?: string;
}
