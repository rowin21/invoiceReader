import OpenAI from 'openai';
import { BaseAIProvider } from './BaseAIProvider';
import { Invoice } from '@shared/invoiceSchema';
import { aiConfig } from '../config/aiConfig';
import { buildPrompt } from '../utils/promptBuilder';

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

      const response = await this.openai.chat.completions.create({
        model: aiConfig.openaiModel,
        messages: [
          {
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
          },
        ],
        response_format: { type: 'json_object' },
      });

      const text = response.choices[0].message.content || '{}';
      return JSON.parse(text) as Invoice;
    } catch (error: any) {
      throw new Error(`OpenAI Extraction Error: ${error.message}`);
    }
  }
}
