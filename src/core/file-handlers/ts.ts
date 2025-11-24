import fs from 'fs/promises';
import path from 'path';
import { FileHandler } from '../types';

export class TsHandler implements FileHandler {
  extensions = ['.ts', '.js'];

  async read(filePath: string): Promise<Record<string, any>> {
    // Dynamic import requires absolute path or relative to this file.
    const absolutePath = path.resolve(filePath);

    delete require.cache[require.resolve(absolutePath)];
    const module = await import(absolutePath);
    return module.default || module;
  }

  async write(filePath: string, content: Record<string, any>): Promise<void> {
    const jsonContent = JSON.stringify(content, null, 2);
    const fileContent = `export default ${jsonContent};\n`;
    await fs.writeFile(filePath, fileContent, 'utf-8');
  }
}
