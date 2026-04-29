import { Invoice } from '@shared/invoiceSchema';

export abstract class BaseAIProvider {
  abstract extractInvoice(
    base64: string,
    mimeType: string,
    fileType: string
  ): Promise<Invoice>;

  protected parseJSONResponse(response: string): Invoice {
    try {
      // Remove markdown code blocks if present
      const cleaned = response.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleaned) as Invoice;
    } catch (error) {
      console.error('JSON Parsing Error:', error);
      console.log('Original Response:', response);
      throw new Error('Failed to parse AI response as valid JSON');
    }
  }
}
