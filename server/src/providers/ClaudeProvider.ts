import Anthropic from '@anthropic-ai/sdk';
import { BaseAIProvider } from './BaseAIProvider';
import { Invoice } from '@shared/invoiceSchema';
import { aiConfig } from '../config/aiConfig';
import { buildPrompt } from '../utils/promptBuilder';

export class ClaudeProvider extends BaseAIProvider {
  private anthropic: Anthropic;

  constructor() {
    super();
    if (!aiConfig.claudeKey) {
      throw new Error('CLAUDE_API_KEY is not defined');
    }
    this.anthropic = new Anthropic({ apiKey: aiConfig.claudeKey });
  }

  async extractInvoice(
    base64: string,
    mimeType: string,
    fileType: string
  ): Promise<Invoice> {
    try {
      const prompt = buildPrompt(fileType);
      
      const message = await this.anthropic.messages.create({
        model: aiConfig.claudeModel as any,
        max_tokens: 4096,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: mimeType as any,
                  data: base64,
                },
              },
              {
                type: 'text',
                text: prompt,
              },
            ],
          },
        ],
      });

      const text = (message.content[0] as any).text;
      const cleanedJson = this.cleanJsonResponse(text);
      return JSON.parse(cleanedJson) as Invoice;
    } catch (error: any) {
      throw new Error(`Claude Extraction Error: ${error.message}`);
    }
  }
}
