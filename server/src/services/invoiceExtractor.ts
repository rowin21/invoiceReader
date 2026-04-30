import { z } from 'zod';
import { Invoice } from '@shared/invoiceSchema';
import { AIProviderFactory } from './AIProviderFactory';
import { processFile } from './fileProcessor';

const InvoiceZodSchema = z.object({
  invoice_number: z.string().nullable().default(null),
  invoice_date: z.string().nullable().default(null),
  due_date: z.string().nullable().default(null),
  currency: z.string().nullable().default(null),
  job_number: z.string().nullable().default(null),
  project_name: z.string().nullable().default(null),
  project_address: z.string().nullable().default(null),
  check_number: z.string().nullable().default(null),
  vendor: z.object({
    name: z.string().nullable().default(null),
    address: z.string().nullable().default(null),
    email: z.string().nullable().default(null),
    phone: z.string().nullable().default(null),
    tax_id: z.string().nullable().default(null),
  }).default({}),
  customer: z.object({
    name: z.string().nullable().default(null),
    address: z.string().nullable().default(null),
    email: z.string().nullable().default(null),
    phone: z.string().nullable().default(null),
  }).default({}),
  line_items: z.array(z.object({
    description: z.string().default(''),
    quantity: z.number().nullable().default(null),
    unit: z.string().nullable().default(null),
    unit_price: z.number().nullable().default(null),
    total: z.number().nullable().default(null),
  })).default([]),
  subtotal: z.number().nullable().default(null),
  tax_amount: z.number().nullable().default(null),
  tax_rate: z.number().nullable().default(null),
  discount: z.number().nullable().default(null),
  total_amount: z.number().nullable().default(null),
  payment_terms: z.string().nullable().default(null),
  notes: z.string().nullable().default(null),
  file_type: z.string().nullable().default(null),
  confidence_score: z.number().nullable().default(null),
});

export async function extractInvoiceData(
  buffer: Buffer,
  mimeType: string,
  fileType: string,
  providerName?: string
): Promise<Invoice> {
  const fileContent = await processFile(buffer, mimeType);
  const provider = AIProviderFactory.getProvider(providerName);
  
  const rawData = await provider.extractInvoice(fileContent.base64, fileContent.mimeType, fileType);
  
  // Validate and clean data
  const validatedData = InvoiceZodSchema.parse(rawData);
  return validatedData as Invoice;
}

export async function extractInvoiceDataFromAll(
  buffer: Buffer,
  mimeType: string,
  fileType: string
): Promise<Record<string, { data: Invoice | null; error: string | null }>> {
  const fileContent = await processFile(buffer, mimeType);
  const providers = ['gemini', 'claude', 'openai'];
  
  const results: Record<string, { data: Invoice | null; error: string | null }> = {};
  
  await Promise.all(
    providers.map(async (p) => {
      try {
        const provider = AIProviderFactory.getProvider(p);
        const rawData = await provider.extractInvoice(fileContent.base64, fileContent.mimeType, fileType);
        const validatedData = InvoiceZodSchema.parse(rawData);
        results[p] = { data: validatedData as Invoice, error: null };
      } catch (error: any) {
        console.error(`Error extracting with ${p}:`, error.message);
        results[p] = { data: null, error: error.message };
      }
    })
  );
  
  return results;
}
