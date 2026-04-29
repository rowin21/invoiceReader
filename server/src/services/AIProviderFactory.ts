import { aiConfig } from '../config/aiConfig';
import { BaseAIProvider } from '../providers/BaseAIProvider';
import { GeminiProvider } from '../providers/GeminiProvider';
import { ClaudeProvider } from '../providers/ClaudeProvider';
import { OpenAIProvider } from '../providers/OpenAIProvider';

export class AIProviderFactory {
  static getProvider(requestedProvider?: string): BaseAIProvider {
    const provider = (requestedProvider || aiConfig.provider).toLowerCase();

    switch (provider) {
      case 'gemini':
        return new GeminiProvider();
      case 'claude':
        return new ClaudeProvider();
      case 'openai':
        return new OpenAIProvider();
      default:
        throw new Error(`Unsupported AI provider: ${provider}`);
    }
  }
}
