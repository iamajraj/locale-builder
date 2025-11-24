import { translate } from 'google-translate-api-x';
import { TranslatorAdapter } from '../core/types';

export class GoogleTranslateAdapter implements TranslatorAdapter {
  name = 'GoogleTranslate';

  async translate(text: string, targetLang: string): Promise<string> {
    try {
      const res = await translate(text, { to: targetLang });
      return res.text;
    } catch (error) {
      return text; // Fallback
    }
  }

  async translateBatch(texts: string[], targetLang: string): Promise<string[]> {
    try {
      const res = await translate(texts, { to: targetLang });
      // res is array of results if input is array
      if (Array.isArray(res)) {
        return (res as any[]).map((r) => r.text);
      } else {
        // Should not happen if input is array, but just in case
        return [(res as any).text];
      }
    } catch (error) {
      // Fallback to sequential if batch fails
      const results = [];
      for (const text of texts) {
        results.push(await this.translate(text, targetLang));
      }
      return results;
    }
  }
}
