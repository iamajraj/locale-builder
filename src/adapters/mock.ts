import { TranslatorAdapter } from '../core/types';

export class MockAdapter implements TranslatorAdapter {
  name = 'MockTranslator';

  async translate(text: string, targetLang: string): Promise<string> {
    return `[${targetLang}] ${text}`;
  }
}
