import fs from 'fs/promises';
import yaml from 'js-yaml';
import { FileHandler } from '../types';

export class YamlHandler implements FileHandler {
  extensions = ['.yaml', '.yml'];

  async read(filePath: string): Promise<Record<string, any>> {
    const content = await fs.readFile(filePath, 'utf-8');
    return yaml.load(content) as Record<string, any>;
  }

  async write(filePath: string, content: Record<string, any>): Promise<void> {
    await fs.writeFile(filePath, yaml.dump(content), 'utf-8');
  }
}
