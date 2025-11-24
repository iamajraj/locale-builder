import path from 'path';
import fs from 'fs/promises';
import { TranslationEngine } from '../src/core/engine';
import { MockAdapter } from '../src/adapters/mock';

const tmpDir = path.join(__dirname, 'tmp');
const sourceFileJson = path.join(tmpDir, 'en.json');
const targetFileJson = path.join(tmpDir, 'es.json');
const sourceFileYaml = path.join(tmpDir, 'en.yaml');
const targetFileYaml = path.join(tmpDir, 'es.yaml');
const sourceFileTs = path.join(tmpDir, 'en.ts');
const targetFileTs = path.join(tmpDir, 'es.ts');

describe('TranslationEngine', () => {
  beforeAll(async () => {
    await fs.mkdir(tmpDir, { recursive: true });
  });

  afterAll(async () => {
    await fs.rm(tmpDir, { recursive: true, force: true });
  });

  it('should translate a simple JSON file', async () => {
    const sourceContent = {
      hello: 'Hello',
      nested: {
        world: 'World',
      },
    };
    await fs.writeFile(sourceFileJson, JSON.stringify(sourceContent), 'utf-8');

    const engine = new TranslationEngine({
      sourceFile: sourceFileJson,
      targetLanguages: ['es'],
      outputDir: tmpDir,
      translator: new MockAdapter(),
    });

    await engine.run();

    const targetContent = JSON.parse(
      await fs.readFile(targetFileJson, 'utf-8')
    );
    expect(targetContent).toEqual({
      hello: '[es] Hello',
      nested: {
        world: '[es] World',
      },
    });
  });

  it('should respect existing translations (incremental)', async () => {
    // Create existing target with one key translated manually
    const existingTarget = {
      hello: 'Hola', // Manual translation
      nested: {
        // world is missing
      },
    };
    await fs.writeFile(targetFileJson, JSON.stringify(existingTarget), 'utf-8');

    const engine = new TranslationEngine({
      sourceFile: sourceFileJson,
      targetLanguages: ['es'],
      outputDir: tmpDir,
      translator: new MockAdapter(),
    });

    await engine.run();

    const targetContent = JSON.parse(
      await fs.readFile(targetFileJson, 'utf-8')
    );
    expect(targetContent).toEqual({
      hello: 'Hola', // Preserved
      nested: {
        world: '[es] World', // Translated
      },
    });
  });

  it('should translate a YAML file', async () => {
    const sourceContent = `
hello: Hello
nested:
  world: World
`;
    await fs.writeFile(sourceFileYaml, sourceContent, 'utf-8');

    const engine = new TranslationEngine({
      sourceFile: sourceFileYaml,
      targetLanguages: ['es'],
      outputDir: tmpDir,
      translator: new MockAdapter(),
    });

    await engine.run();

    const targetContent = await fs.readFile(targetFileYaml, 'utf-8');
    // Simple check for YAML content
    expect(targetContent).toContain("hello: '[es] Hello'");
    expect(targetContent).toContain("world: '[es] World'");
  });

  it('should translate a TypeScript file', async () => {
    const sourceContent = `export default {
  hello: 'Hello',
  nested: {
    world: 'World'
  }
};`;
    await fs.writeFile(sourceFileTs, sourceContent, 'utf-8');

    const engine = new TranslationEngine({
      sourceFile: sourceFileTs,
      targetLanguages: ['es'],
      outputDir: tmpDir,
      translator: new MockAdapter(),
    });

    await engine.run();

    const targetContent = await fs.readFile(targetFileTs, 'utf-8');
    expect(targetContent).toContain('export default {');
    expect(targetContent).toContain('"hello": "[es] Hello"');
    expect(targetContent).toContain('"world": "[es] World"');
  });
});
