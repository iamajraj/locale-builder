import fs from 'fs/promises';
import { FileHandler } from '../types';

export class JsonHandler implements FileHandler {
  extensions = ['.json'];

  async read(filePath: string): Promise<Record<string, any>> {
    const content = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(content);
  }

  async write(filePath: string, content: Record<string, any>): Promise<void> {
    await fs.writeFile(filePath, JSON.stringify(content, null, 2), 'utf-8');
  }
}
