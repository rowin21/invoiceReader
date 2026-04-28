import { Invoice } from '@shared/invoiceSchema';

export abstract class BaseAIProvider {
  abstract extractInvoice(
    base64: string,
    mimeType: string,
    fileType: string
  ): Promise<Invoice>;

  protected cleanJsonResponse(response: string): string {
    // Remove markdown code blocks if present
    let cleaned = response.replace(/```json/g, '').replace(/```/g, '').trim();
    return cleaned;
  }
}
