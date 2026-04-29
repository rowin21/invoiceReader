import { GoogleGenerativeAI } from '@google/generative-ai';
import { BaseAIProvider } from './BaseAIProvider';
import { Invoice } from '@shared/invoiceSchema';
import { aiConfig } from '../config/aiConfig';
import { buildPrompt } from '../utils/promptBuilder';

export class GeminiProvider extends BaseAIProvider {
  private genAI: GoogleGenerativeAI;

  constructor() {
    super();
    if (!aiConfig.geminiKey) {
      throw new Error('GEMINI_API_KEY is not defined');
    }
    this.genAI = new GoogleGenerativeAI(aiConfig.geminiKey);
  }

  async extractInvoice(
    base64: string,
    mimeType: string,
    fileType: string
  ): Promise<Invoice> {
    const maxRetries = 5;
    const initialDelay = 2000;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const model = this.genAI.getGenerativeModel(
          { 
            model: aiConfig.geminiModel,
            generationConfig: {
              responseMimeType: 'application/json',
            }
          },
          { apiVersion: 'v1beta' }
        );
        const prompt = buildPrompt(fileType);

        const result = await model.generateContent([
          prompt,
          {
            inlineData: {
              data: base64,
              mimeType: mimeType,
            },
          },
        ]);

        const response = await result.response;
        const text = response.text();
        const cleanedJson = this.cleanJsonResponse(text);
        return JSON.parse(cleanedJson) as Invoice;
      } catch (error: any) {
        const is503 = error.message?.includes('503') || error.message?.includes('Service Unavailable');
        
        if (is503 && attempt < maxRetries) {
          const delay = initialDelay * Math.pow(2, attempt - 1);
          console.log(`[Gemini] 503 Error. Retrying in ${delay}ms... (Attempt ${attempt}/${maxRetries})`);
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }
        
        throw new Error(`Gemini Extraction Error: ${error.message}`);
      }
    }
    throw new Error('Gemini Extraction Error: Max retries exceeded');
  }
}
