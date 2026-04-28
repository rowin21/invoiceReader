import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

export const aiConfig = {
  provider: (process.env.AI_PROVIDER || 'gemini').toLowerCase(),
  geminiKey: (process.env.GEMINI_API_KEY || '').trim(),
  geminiModel: (process.env.GEMINI_MODEL || 'gemini-1.5-flash-latest').trim(),
  claudeKey: (process.env.CLAUDE_API_KEY || '').trim(),
  claudeModel: (process.env.CLAUDE_MODEL || 'claude-3-5-sonnet-20240620').trim(),
  openaiKey: (process.env.OPENAI_API_KEY || '').trim(),
  openaiModel: (process.env.OPENAI_MODEL || 'gpt-4o').trim(),
  port: parseInt(process.env.PORT || '5000', 10),
};

export const validateConfig = () => {
  const { provider, geminiKey, claudeKey, openaiKey } = aiConfig;
  
  if (provider === 'gemini' && !geminiKey) {
    throw new Error('GEMINI_API_KEY is missing in .env');
  }
  if (provider === 'claude' && !claudeKey) {
    throw new Error('CLAUDE_API_KEY is missing in .env');
  }
  if (provider === 'openai' && !openaiKey) {
    throw new Error('OPENAI_API_KEY is missing in .env');
  }
};
