export interface Invoice {
  invoice_number: string | null;
  invoice_date: string | null;
  due_date: string | null;
  currency: string | null;
  job_number: string | null;
  project_name: string | null;
  project_address: string | null;
  check_number: string | null;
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
    description: string;
    quantity: number | null;
    unit: string | null;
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

export const defaultInvoice: Invoice = {
  invoice_number: null,
  invoice_date: null,
  due_date: null,
  currency: null,
  job_number: null,
  project_name: null,
  project_address: null,
  check_number: null,
  vendor: {
    name: null,
    address: null,
    email: null,
    phone: null,
    tax_id: null,
  },
  customer: {
    name: null,
    address: null,
    email: null,
    phone: null,
  },
  line_items: [],
  subtotal: null,
  tax_amount: null,
  tax_rate: null,
  discount: null,
  total_amount: null,
  payment_terms: null,
  notes: null,
  file_type: null,
  confidence_score: null,
};
