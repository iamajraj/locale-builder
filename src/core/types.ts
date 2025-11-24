export interface TranslationOptions {
  sourceFile: string;
  targetLanguages: string[];
  outputDir: string;
  translator: TranslatorAdapter;
  merge?: boolean;
}

export interface TranslatorAdapter {
  translate(text: string, targetLang: string): Promise<string>;
  name: string;
}

export interface FileHandler {
  read(filePath: string): Promise<Record<string, any>>;
  write(filePath: string, content: Record<string, any>): Promise<void>;
  extensions: string[];
}
