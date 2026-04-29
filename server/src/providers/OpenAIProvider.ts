import pdf from 'pdf-parse';
import { aiConfig } from '../config/aiConfig';
import { buildPrompt } from '../utils/promptBuilder';
import { BaseAIProvider } from './BaseAIProvider';
import { Invoice } from '@shared/invoiceSchema';
import OpenAI from 'openai';

export class OpenAIProvider extends BaseAIProvider {
  private openai: OpenAI;

  constructor() {
    super();
    if (!aiConfig.openaiKey) {
      throw new Error('OPENAI_API_KEY is not defined');
    }
    this.openai = new OpenAI({ apiKey: aiConfig.openaiKey });
  }

  async extractInvoice(
    base64: string,
    mimeType: string,
    fileType: string
  ): Promise<Invoice> {
    try {
      const prompt = buildPrompt(fileType);
      
      console.log('--- OpenAI Request Diagnostic ---');
      console.log(`Target Model: ${aiConfig.openaiModel}`);
      console.log(`Mime Type: ${mimeType}`);
      console.log(`File Type: ${fileType}`);
      console.log('---------------------------------');

      const isText = mimeType === 'text/plain';
      const isPdf = mimeType === 'application/pdf';
      
      // System instructions for data integrity
      const systemMessage = {
        role: 'system',
        content: "You are a precise data extraction tool. CRITICAL RULES: 1. Clean invoice numbers by removing leading '#', '##', or '-' characters, but preserve internal ones (e.g., keep 'L-101'). 2. If 'project_name' or 'project_address' are not explicitly stated, return null. Accuracy is more important than completeness."
      };

      let userMessage: any;

      if (isText || isPdf) {
        // For Excel/Word or PDF (convert to text for OpenAI)
        let textData = '';
        if (isPdf) {
          const buffer = Buffer.from(base64, 'base64');
          const pdfData = await pdf(buffer);
          textData = pdfData.text;
        } else {
          textData = Buffer.from(base64, 'base64').toString('utf-8');
        }

        userMessage = {
          role: 'user',
          content: `${prompt}\n\nEXTRACTED DATA FROM ${fileType.toUpperCase()} FILE:\n${textData}`,
        };
      } else {
        // For Images
        userMessage = {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType};base64,${base64}`,
              },
            },
          ],
        };
      }

      const response = await this.openai.chat.completions.create({
        model: aiConfig.openaiModel,
        messages: [systemMessage, userMessage],
        response_format: { type: 'json_object' },
      });

      const text = response.choices[0].message.content || '{}';
      return this.parseJSONResponse(text);
    } catch (error: any) {
      throw new Error(`OpenAI Extraction Error: ${error.message}`);
    }
  }
}
