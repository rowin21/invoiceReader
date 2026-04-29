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
    this.anthropic = new Anthropic({ 
      apiKey: aiConfig.claudeKey,
      defaultHeaders: { 'anthropic-beta': 'pdfs-2024-09-25' }
    });
  }

  async extractInvoice(
    base64: string,
    mimeType: string,
    fileType: string
  ): Promise<Invoice> {
    try {
      const prompt = buildPrompt(fileType);
      
      console.log('--- Claude Request Diagnostic ---');
      console.log(`Target Model: ${aiConfig.claudeModel}`);
      console.log(`Mime Type: ${mimeType}`);
      console.log(`File Type: ${fileType}`);
      console.log('---------------------------------');

      const isPdf = mimeType === 'application/pdf';
      const isText = mimeType === 'text/plain';
      
      let content: any[] = [];

      if (isText) {
        // For Excel/Word (converted to text), include data in the prompt
        const textData = Buffer.from(base64, 'base64').toString('utf-8');
        content = [
          {
            type: 'text',
            text: `${prompt}\n\nEXTRACTED DATA FROM ${fileType.toUpperCase()} FILE:\n${textData}`,
          },
        ];
      } else {
        // For Images and PDFs
        content = [
          {
            type: isPdf ? 'document' : 'image',
            source: {
              type: 'base64',
              media_type: mimeType as any,
              data: base64,
            },
          } as any,
          {
            type: 'text',
            text: prompt,
          },
        ];
      }

      const message = await this.anthropic.messages.create({
        model: aiConfig.claudeModel as any,
        max_tokens: 4096,
        system: "You are a precise data extraction tool. CRITICAL RULE: If 'project_name' or 'project_address' are not explicitly stated as a separate 'Ship To' or 'Job Site', you MUST return null for those fields. NEVER, under any circumstances, copy the Customer name or address into the Project fields. Accuracy is more important than completeness.",
        messages: [
          {
            role: 'user',
            content: content,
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
