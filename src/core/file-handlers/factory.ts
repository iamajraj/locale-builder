import path from 'path';
import { FileHandler } from '../types';
import { JsonHandler } from './json';
import { YamlHandler } from './yaml';
import { TsHandler } from './ts';

export class FileHandlerFactory {
  private static handlers: FileHandler[] = [
    new JsonHandler(),
    new YamlHandler(),
    new TsHandler(),
  ];

  static getHandler(filePath: string): FileHandler {
    const ext = path.extname(filePath);
    const handler = this.handlers.find((h) => h.extensions.includes(ext));
    if (!handler) {
      throw new Error(`Unsupported file extension: ${ext}`);
    }
    return handler;
  }
}
