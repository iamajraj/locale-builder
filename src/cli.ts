#!/usr/bin/env node
import { Command } from 'commander';
import path from 'path';
import { TranslationEngine } from './core/engine';
import { GoogleTranslateAdapter } from './adapters/google-translate';
import { MockAdapter } from './adapters/mock';
import { logger } from './utils/logger';

const program = new Command();

program
  .name('locale-builder')
  .description('CLI to automate i18n file translations')
  .version('1.0.0');

program
  .command('translate')
  .description('Translate a source locale file to target languages')
  .argument('<sourceFile>', 'Path to the source locale file (e.g., en.json)')
  .option(
    '-t, --target <languages>',
    'Comma-separated target languages (e.g., es,fr,de)',
    (val: string) => val.split(',')
  )
  .option('-o, --output <dir>', 'Output directory for translated files')
  .option('--mock', 'Use mock translator for testing', false)
  .action(async (sourceFile: string, options: any) => {
    try {
      const absoluteSourcePath = path.resolve(process.cwd(), sourceFile);
      const outputDir = options.output
        ? path.resolve(process.cwd(), options.output)
        : path.dirname(absoluteSourcePath);

      if (!options.target || options.target.length === 0) {
        logger.error(
          'Please specify at least one target language using -t or --target'
        );
        process.exit(1);
      }

      let translator;
      if (options.mock) {
        translator = new MockAdapter();
      } else {
        translator = new GoogleTranslateAdapter();
      }

      const engine = new TranslationEngine({
        sourceFile: absoluteSourcePath,
        targetLanguages: options.target,
        outputDir: outputDir,
        translator: translator,
      });

      await engine.run();
    } catch (error: any) {
      logger.error(error.message);
      process.exit(1);
    }
  });

program.parse();
