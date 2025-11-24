import path from 'path';
import fs from 'fs/promises';
import { TranslationOptions } from './types';
import { FileHandlerFactory } from './file-handlers/factory';
import { flattenObject, unflattenObject } from '../utils/object';
import { logger } from '../utils/logger';
import { GoogleTranslateAdapter } from '../adapters/google-translate';

export class TranslationEngine {
  constructor(private options: TranslationOptions) {}

  async run() {
    const { sourceFile, targetLanguages, outputDir, translator } = this.options;

    logger.info(`Reading source file: ${sourceFile}`);
    const sourceHandler = FileHandlerFactory.getHandler(sourceFile);
    const sourceContent = await sourceHandler.read(sourceFile);
    const flatSource = flattenObject(sourceContent);
    const sourceKeys = Object.keys(flatSource);

    logger.info(`Found ${sourceKeys.length} keys in source.`);

    for (const lang of targetLanguages) {
      logger.info(`Processing language: ${lang}`);

      // Determine output file path
      const ext = path.extname(sourceFile);
      const outputFileName = `${lang}${ext}`;
      const outputPath = path.join(outputDir, outputFileName);

      let existingContent = {};
      let flatExisting: Record<string, any> = {};

      // Check if file exists to support incremental
      try {
        const targetHandler = FileHandlerFactory.getHandler(outputPath);
        // Check if file exists
        await fs.access(outputPath);
        existingContent = await targetHandler.read(outputPath);
        flatExisting = flattenObject(existingContent);
        logger.info(`  Loaded existing translations from ${outputPath}`);
      } catch (e) {
        logger.info(`  No existing file found at ${outputPath}, creating new.`);
      }

      const keysToTranslate: string[] = [];
      const valuesToTranslate: string[] = [];
      const finalFlatMap: Record<string, any> = {};

      for (const key of sourceKeys) {
        const sourceValue = flatSource[key];

        if (flatExisting[key]) {
          // Key exists in target, keep it
          finalFlatMap[key] = flatExisting[key];
        } else if (typeof sourceValue !== 'string') {
          // Non-string value (number, boolean), copy as is
          finalFlatMap[key] = sourceValue;
        } else {
          // Key missing and is string, needs translation
          keysToTranslate.push(key);
          valuesToTranslate.push(sourceValue);
        }
      }

      if (keysToTranslate.length > 0) {
        logger.info(`  Translating ${keysToTranslate.length} keys...`);

        let translatedValues: string[] = [];

        // Check if translator supports batching
        if (translator instanceof GoogleTranslateAdapter) {
          translatedValues = await translator.translateBatch(
            valuesToTranslate,
            lang
          );
        } else {
          // Sequential fallback
          for (const val of valuesToTranslate) {
            translatedValues.push(await translator.translate(val, lang));
          }
        }

        // Map back
        keysToTranslate.forEach((key, index) => {
          finalFlatMap[key] = translatedValues[index];
        });
      } else {
        logger.info(`  No new keys to translate.`);
      }

      const finalContent = unflattenObject(finalFlatMap);

      // Write
      const targetHandler = FileHandlerFactory.getHandler(outputPath);
      // Ensure dir exists
      await fs.mkdir(path.dirname(outputPath), { recursive: true });
      await targetHandler.write(outputPath, finalContent);
      logger.success(`  Saved ${lang} translations to ${outputPath}`);
    }
  }
}
