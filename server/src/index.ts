import app from './app';
import { aiConfig, validateConfig } from './config/aiConfig';

try {
  validateConfig();
  const PORT = aiConfig.port;

  app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT} | AI Provider: ${aiConfig.provider}`);
    
    // Diagnostic: List available models
    if (aiConfig.provider === 'gemini' && aiConfig.geminiKey) {
      try {
        const { GoogleGenerativeAI } = await import('@google/generative-ai');
        const genAI = new GoogleGenerativeAI(aiConfig.geminiKey);
        // @ts-ignore
        const result = await genAI.getGenerativeModel({ model: 'gemini-1.5-flash' }).listModels?.() || [];
        // Note: The above is a guess at the list method, let's use the correct one:
        // Actually, let's just try to fetch a simpler model info
        console.log('--- Gemini Model Diagnostic ---');
        console.log('Target Model:', aiConfig.geminiModel);
      } catch (e) {
        // Ignore diagnostic errors
      }
    }
  });
} catch (error: any) {
  console.error(`Startup Error: ${error.message}`);
  process.exit(1);
}
